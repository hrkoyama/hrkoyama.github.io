---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless a=0.7,b=0.8,tau=12.5. Start at resting equilibrium for I=0, apply I=0.8 only during t=10..20 and integrate to t=80. No calibration to physiological physical units.",
      "ja": "2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000049",
      "kind": "case",
      "legacy_ids": [
        "fitzhugh-nagumo"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-22/models/cases.json",
              "pointer": "/4",
              "role": "case-definition",
              "sha256": "c60ac7dc8a7ce05fface595c19035c6feeb289d3b4d3a8f014024092abfdd69f"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/inputs.json",
              "role": "input",
              "sha256": "d811fee40a9480ca5ce51acdf3121bbc92d7af9158988286f4b4919debc31182"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/inputs.json",
              "pointer": "/cases/fitzhugh-nagumo",
              "role": "input",
              "sha256": "1b6551a41ff103f747ba51ea84b5da0ea35e6ca838a3adb9e03d65a1c2ca60f8"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/inputs.json",
              "role": "acceptance",
              "sha256": "d811fee40a9480ca5ce51acdf3121bbc92d7af9158988286f4b4919debc31182"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/cases.json",
              "pointer": "/4/formulas",
              "role": "reference",
              "sha256": "3e6422c5979f1b9b51ec88cd660848dfba79bcf5f7ef0556dd04ae6bb1487311"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/cases.json",
              "pointer": "/4/validation",
              "role": "reference",
              "sha256": "e998811fddd212b928a3050a8c4d8b27340dc0d2ba3e17811b977a5fa363d3f7"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/results/result.json",
              "pointer": "/cases/4",
              "role": "saved-result",
              "sha256": "e6410631e57a304bd95f553b54d8cc91da0b3e0303851a2a9f3f7f909fcf7a5a"
            },
            {
              "path": "code/validated-examples/2026-11-22/models/verification.json",
              "role": "saved-verification",
              "sha256": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2"
            }
          ],
          "label": {
            "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
            "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
          },
          "problem_refs": [
            "NMA-P-000044@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000056@00"
          ]
        }
      ]
    },
    "legacy_id": "fitzhugh-nagumo",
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
      "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
      "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
    },
    "original_metadata_description": {
      "en": "Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.",
      "ja": "2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。"
    },
    "records": [
      {
        "algorithm": {
          "en": "Use original RK4 with steps 0.1/0.05/0.025, splitting time intervals exactly at pulse discontinuities. At output spacing 0.1, measure the peak and distance from rest.",
          "ja": "独自RK4を刻み0.1/0.05/0.025で使用し、パルスの不連続点で時間区間を厳密に分割します。出力刻み0.1でピークと休止状態からの距離も測定します。"
        },
        "assumptions": {
          "en": "Dimensionless a=0.7,b=0.8,tau=12.5. Start at resting equilibrium for I=0, apply I=0.8 only during t=10..20 and integrate to t=80. No calibration to physiological physical units.",
          "ja": "無次元a=0.7,b=0.8,tau=12.5。I=0の休止平衡からt=10〜20だけI=0.8を与え、t=80まで進めます。生理学的な物理単位への較正はしません。"
        },
        "domains": [
          "biology",
          "time"
        ],
        "edition": "2026-11-22",
        "editorial_note": null,
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja"
        },
        "execution_navigation": {
          "equations": [],
          "figure": {
            "caption": {
              "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: saved validation figure for this execution.",
              "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照：この実行例の保存済み検証図。"
            },
            "height": 504,
            "kind": "case-validation",
            "sha256": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png",
            "width": 1680
          },
          "formulation": {
            "latex": [
              "\\dot v=v-v^3/3-w+I(t),\\qquad \\dot w=(v+a-bw)/\\tau"
            ],
            "note": {
              "en": "Use original RK4 with steps 0.1/0.05/0.025, splitting time intervals exactly at pulse discontinuities. At output spacing 0.1, measure the peak and distance from rest.",
              "ja": "独自RK4を刻み0.1/0.05/0.025で使用し、パルスの不連続点で時間区間を厳密に分割します。出力刻み0.1でピークと休止状態からの距離も測定します。"
            },
            "role": "example-definition",
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en#fitzhugh-nagumo-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja#fitzhugh-nagumo-ja-algorithm"
            }
          },
          "id": "fitzhugh-nagumo",
          "kind": "supplement",
          "methods": [
            {
              "id": "rk4",
              "name": {
                "en": "Classical RK4",
                "ja": "古典的RK4"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
            "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja"
                },
                "id": "fitzhugh-nagumo",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
                  "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
                },
                "scope": {
                  "en": "Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.",
                  "ja": "2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=ja"
            },
            "id": "fitzhugh-nagumo",
            "image": {
              "caption": {
                "en": "A dimensionless two-variable FHN-type ODE with a t=10..20 current pulse: stored RK4/DOP853 excitation and recovery, steps 0.1/0.05/0.025 and all-output-time differences.",
                "ja": "無次元の2変数FHN型ODEにt=10〜20の電流パルス。DOP853参照とRK4の興奮・回復、刻み0.1/0.05/0.025の収束と全出力点の差を保存結果から表示。"
              },
              "height": 504,
              "sha256": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png",
              "width": 1680
            },
            "name": {
              "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
              "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
            }
          },
          "references": {
            "cases": [],
            "note": {
              "en": "Compare separate SciPy DOP853 at rtol=1e-11 and 1e-13 to check reference sensitivity; measure maximum solution error and time order against the tighter reference. Peak time is resolved only on the output grid.",
              "ja": "別実装SciPy DOP853のrtol1e-11と1e-13を比較して参照の感度を確認し、厳しい参照への最大解誤差と時間次数を評価します。ピーク時刻は出力格子上の精度です。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en#fitzhugh-nagumo-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja#fitzhugh-nagumo-ja-validation"
            }
          }
        },
        "formulas": [
          "\\dot v=v-v^3/3-w+I(t),\\qquad \\dot w=(v+a-bw)/\\tau"
        ],
        "group": "models",
        "id": "fitzhugh-nagumo",
        "limits": {
          "en": "Scoped verification of an FHN/BVP-style reduced ODE. It excludes full HH ion channels, spatial axons, patient data and experimental electrophysiology reproduction.",
          "ja": "FHN/BVP型の縮約ODEの限定検証です。HH全イオンチャネル、空間軸索、患者データ、実測電気生理の再現を含みません。"
        },
        "measured": {
          "checks": {
            "excitation": true,
            "peak_time": true,
            "peak_voltage": true,
            "recovery": true,
            "reference_tolerance": true,
            "solution_error": true,
            "time_order": true
          },
          "duration_seconds": 0.07793341699925804,
          "id": "fitzhugh-nagumo",
          "input_sha256": "a1eb58d41b76798faa7c65aedf157e29ad28a46bd9a364b4424603206f0b17d4",
          "metrics": {
            "finest_max_error": 6.469538016418142e-08,
            "minimum_temporal_order": 4.06818366368244,
            "peak_time_error": 0.0,
            "peak_v": 2.099845449002621,
            "peak_v_error": 2.613303262677391e-08,
            "recovery_distance": 2.3590633279280127e-05,
            "reference_tolerance_difference": 1.673639005161931e-10
          },
          "passed": true,
          "records": [
            {
              "dt": 0.1,
              "inverse_dt": 10.0,
              "max_error": 1.9085288673448275e-05,
              "peak_time": 13.3,
              "peak_v": 2.099837371034209,
              "recovery_distance": 2.3590640972903643e-05,
              "sequence": "time"
            },
            {
              "dt": 0.05,
              "inverse_dt": 20.0,
              "max_error": 1.0852219762824689e-06,
              "peak_time": 13.3,
              "peak_v": 2.0998450295279296,
              "recovery_distance": 2.359063374290926e-05,
              "sequence": "time"
            },
            {
              "dt": 0.025,
              "inverse_dt": 40.0,
              "max_error": 6.469538016418142e-08,
              "peak_time": 13.3,
              "peak_v": 2.099845449002621,
              "recovery_distance": 2.3590633279280127e-05,
              "sequence": "time"
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.1,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.30000000000000004,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.6000000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.7000000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.8,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 0.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.1,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.2000000000000002,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.3,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.4000000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.6,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.7000000000000002,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.8,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 1.9000000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.1,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.3000000000000003,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.4000000000000004,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.6,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.7,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 2.8000000000000003,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 2.9000000000000004,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 3.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 3.1,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 3.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 3.3000000000000003,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 3.4000000000000004,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 3.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 3.6,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 3.7,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 3.8000000000000003,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 3.9000000000000004,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.1000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.3,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.6000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.7,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.800000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 4.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 5.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 5.1000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 5.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 5.300000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 5.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 5.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 5.6000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 5.7,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 5.800000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 5.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 6.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 6.1000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440344,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 6.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.300000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.6000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.7,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.800000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 6.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.1000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.2,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.300000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.6000000000000005,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.7,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.800000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 7.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 8.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 8.1,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 8.200000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440346,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 8.3,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550439,
              "sequence": "trajectory",
              "t": 8.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440348,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 8.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 8.6,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550438,
              "sequence": "trajectory",
              "t": 8.700000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 8.8,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440355,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 8.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440355,
              "reference_w": -0.6242600440550435,
              "sequence": "trajectory",
              "t": 9.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440357,
              "reference_w": -0.6242600440550435,
              "sequence": "trajectory",
              "t": 9.1,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440357,
              "reference_w": -0.6242600440550434,
              "sequence": "trajectory",
              "t": 9.200000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440357,
              "reference_w": -0.6242600440550434,
              "sequence": "trajectory",
              "t": 9.3,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440357,
              "reference_w": -0.6242600440550434,
              "sequence": "trajectory",
              "t": 9.4,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440357,
              "reference_w": -0.6242600440550434,
              "sequence": "trajectory",
              "t": 9.5,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440355,
              "reference_w": -0.6242600440550434,
              "sequence": "trajectory",
              "t": 9.600000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440355,
              "reference_w": -0.6242600440550435,
              "sequence": "trajectory",
              "t": 9.700000000000001,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1994080352440353,
              "reference_w": -0.6242600440550435,
              "sequence": "trajectory",
              "t": 9.8,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 9.9,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.199408035244035,
              "reference_w": -0.6242600440550437,
              "sequence": "trajectory",
              "t": 10.0,
              "v": -1.199408035244035,
              "w": -0.6242600440550439
            },
            {
              "reference_v": -1.1209056589300441,
              "reference_w": -0.6239448782967355,
              "sequence": "trajectory",
              "t": 10.100000000000001,
              "v": -1.1209056590824118,
              "w": -0.6239448782903156
            },
            {
              "reference_v": -1.0444660913732695,
              "reference_w": -0.6230148312826719,
              "sequence": "trajectory",
              "t": 10.200000000000001,
              "v": -1.0444660917041457,
              "w": -0.6230148312735319
            },
            {
              "reference_v": -0.9688504418354353,
              "reference_w": -0.6214852093297173,
              "sequence": "trajectory",
              "t": 10.3,
              "v": -0.9688504423433159,
              "w": -0.6214852093203234
            },
            {
              "reference_v": -0.8929596144928681,
              "reference_w": -0.6193619536244821,
              "sequence": "trajectory",
              "t": 10.4,
              "v": -0.8929596151609995,
              "w": -0.619361953616688
            },
            {
              "reference_v": -0.8157646420580985,
              "reference_w": -0.6166425222482552,
              "sequence": "trajectory",
              "t": 10.5,
              "v": -0.8157646428613063,
              "w": -0.6166425222436622
            },
            {
              "reference_v": -0.7362541570952592,
              "reference_w": -0.6133162850890993,
              "sequence": "trajectory",
              "t": 10.600000000000001,
              "v": -0.7362541580043186,
              "w": -0.613316285089284
            },
            {
              "reference_v": -0.6533925759452383,
              "reference_w": -0.6093645431403067,
              "sequence": "trajectory",
              "t": 10.700000000000001,
              "v": -0.6533925769307792,
              "w": -0.6093645431469795
            },
            {
              "reference_v": -0.566085874739243,
              "reference_w": -0.6047602456845561,
              "sequence": "trajectory",
              "t": 10.8,
              "v": -0.5660858757767581,
              "w": -0.6047602456996839
            },
            {
              "reference_v": -0.4731545042967604,
              "reference_w": -0.599467464277662,
              "sequence": "trajectory",
              "t": 10.9,
              "v": -0.47315450537455345,
              "w": -0.5994674643035542
            },
            {
              "reference_v": -0.3733158518093104,
              "reference_w": -0.5934406895057962,
              "sequence": "trajectory",
              "t": 11.0,
              "v": -0.3733158529403,
              "w": -0.5934406895450521
            },
            {
              "reference_v": -0.2651824208211825,
              "reference_w": -0.5866240494665772,
              "sequence": "trajectory",
              "t": 11.100000000000001,
              "v": -0.2651824220607323,
              "w": -0.5866240495219178
            },
            {
              "reference_v": -0.14728721152574303,
              "reference_w": -0.5789506174961135,
              "sequence": "trajectory",
              "t": 11.200000000000001,
              "v": -0.14728721299453854,
              "w": -0.5789506175698482
            },
            {
              "reference_v": -0.01815498646149694,
              "reference_w": -0.5703420946882727,
              "sequence": "trajectory",
              "t": 11.3,
              "v": -0.018154988370319973,
              "w": -0.5703420947813506
            },
            {
              "reference_v": 0.12355354441371566,
              "reference_w": -0.5607093331965152,
              "sequence": "trajectory",
              "t": 11.4,
              "v": 0.12355354174861913,
              "w": -0.5607093333071389
            },
            {
              "reference_v": 0.2787917034910465,
              "reference_w": -0.5499544062440591,
              "sequence": "trajectory",
              "t": 11.5,
              "v": 0.2787916996627842,
              "w": -0.5499544063663546
            },
            {
              "reference_v": 0.4477440150729828,
              "reference_w": -0.5379751776712345,
              "sequence": "trajectory",
              "t": 11.600000000000001,
              "v": 0.44774400965390776,
              "w": -0.5379751777953939
            },
            {
              "reference_v": 0.6293186354439279,
              "reference_w": -0.5246734194942126,
              "sequence": "trajectory",
              "t": 11.700000000000001,
              "v": 0.6293186281113105,
              "w": -0.5246734196104116
            },
            {
              "reference_v": 0.8206071116538283,
              "reference_w": -0.5099671564876264,
              "sequence": "trajectory",
              "t": 11.8,
              "v": 0.8206071022880636,
              "w": -0.5099671565953973
            },
            {
              "reference_v": 1.016533576772196,
              "reference_w": -0.493806677248787,
              "sequence": "trajectory",
              "t": 11.9,
              "v": 1.0165335653273162,
              "w": -0.4938066773680133
            },
            {
              "reference_v": 1.2100196940417358,
              "reference_w": -0.4761914063632528,
              "sequence": "trajectory",
              "t": 12.0,
              "v": 1.2100196800026033,
              "w": -0.4761914065356525
            },
            {
              "reference_v": 1.3929161266067571,
              "reference_w": -0.4571823740013137,
              "sequence": "trajectory",
              "t": 12.100000000000001,
              "v": 1.3929161082563681,
              "w": -0.45718237427207775
            },
            {
              "reference_v": 1.5575873578488797,
              "reference_w": -0.43690432550341485,
              "sequence": "trajectory",
              "t": 12.200000000000001,
              "v": 1.5575873321708678,
              "w": -0.4369043258926687
            },
            {
              "reference_v": 1.6985567519039497,
              "reference_w": -0.41553442638114724,
              "sequence": "trajectory",
              "t": 12.3,
              "v": 1.6985567158013077,
              "w": -0.4155344268737239
            },
            {
              "reference_v": 1.8134626319552403,
              "reference_w": -0.39328024430182246,
              "sequence": "trajectory",
              "t": 12.4,
              "v": 1.8134625841833274,
              "w": -0.3932802448687103
            },
            {
              "reference_v": 1.9029706874412762,
              "reference_w": -0.37035438951234695,
              "sequence": "trajectory",
              "t": 12.5,
              "v": 1.9029706296907476,
              "w": -0.37035439014191474
            },
            {
              "reference_v": 1.9698947840961447,
              "reference_w": -0.346953501505319,
              "sequence": "trajectory",
              "t": 12.600000000000001,
              "v": 1.969894720433786,
              "w": -0.3469535022158896
            },
            {
              "reference_v": 2.0180828351169597,
              "reference_w": -0.32324569034918194,
              "sequence": "trajectory",
              "t": 12.700000000000001,
              "v": 2.0180827704215796,
              "w": -0.3232456911783237
            },
            {
              "reference_v": 2.0515092351625426,
              "reference_w": -0.29936631912064715,
              "sequence": "trajectory",
              "t": 12.8,
              "v": 2.051509173679003,
              "w": -0.2993663201062
            },
            {
              "reference_v": 2.0737337399661495,
              "reference_w": -0.27541960861333736,
              "sequence": "trajectory",
              "t": 12.9,
              "v": 2.0737336845695697,
              "w": -0.27541960977986996
            },
            {
              "reference_v": 2.087680999470463,
              "reference_w": -0.2514831985346691,
              "sequence": "trajectory",
              "t": 13.0,
              "v": 2.0876809515965062,
              "w": -0.25148319988914014
            },
            {
              "reference_v": 2.095623618118195,
              "reference_w": -0.22761354552014096,
              "sequence": "trajectory",
              "t": 13.100000000000001,
              "v": 2.0956235780646764,
              "w": -0.22761354705429537
            },
            {
              "reference_v": 2.0992637266234815,
              "reference_w": -0.20385097071200645,
              "sequence": "trajectory",
              "t": 13.200000000000001,
              "v": 2.099263693948893,
              "w": -0.20385097240744907
            },
            {
              "reference_v": 2.0998454751356537,
              "reference_w": -0.18022386863980366,
              "sequence": "trajectory",
              "t": 13.3,
              "v": 2.099845449002621,
              "w": -0.18022387047297134
            },
            {
              "reference_v": 2.0982638109468237,
              "reference_w": -0.15675199241409865,
              "sequence": "trajectory",
              "t": 13.4,
              "v": 2.098263790372465,
              "w": -0.15675199436017717
            },
            {
              "reference_v": 2.09515589569452,
              "reference_w": -0.13344891537485265,
              "sequence": "trajectory",
              "t": 13.5,
              "v": 2.09515587970246,
              "w": -0.13344891741021808
            },
            {
              "reference_v": 2.090972481111775,
              "reference_w": -0.11032382836351547,
              "sequence": "trajectory",
              "t": 13.600000000000001,
              "v": 2.090972468814423,
              "w": -0.11032383046707138
            },
            {
              "reference_v": 2.0860312839552004,
              "reference_w": -0.08738283029732097,
              "sequence": "trajectory",
              "t": 13.700000000000001,
              "v": 2.0860312745886818,
              "w": -0.08738283245102971
            },
            {
              "reference_v": 2.0805558531852286,
              "reference_w": -0.06462984520246073,
              "sequence": "trajectory",
              "t": 13.8,
              "v": 2.080555846114826,
              "w": -0.06462984739134968
            },
            {
              "reference_v": 2.074703404790523,
              "reference_w": -0.04206726964404502,
              "sequence": "trajectory",
              "t": 13.9,
              "v": 2.0747033995021993,
              "w": -0.0420672718559661
            },
            {
              "reference_v": 2.0685845492640764,
              "reference_w": -0.019696428143385285,
              "sequence": "trajectory",
              "t": 14.0,
              "v": 2.0685845453489327,
              "w": -0.019696430368645004
            },
            {
              "reference_v": 2.0622771850699104,
              "reference_w": 0.002482107035850268,
              "sequence": "trajectory",
              "t": 14.100000000000001,
              "v": 2.0622771822072976,
              "w": 0.002482104804879046
            },
            {
              "reference_v": 2.0558362484698454,
              "reference_w": 0.024468291441534798,
              "sequence": "trajectory",
              "t": 14.200000000000001,
              "v": 2.0558362464108484,
              "w": 0.02446828921079108
            },
            {
              "reference_v": 2.049300543833047,
              "reference_w": 0.04626245083162718,
              "sequence": "trajectory",
              "t": 14.3,
              "v": 2.0493005423859625,
              "w": 0.04626244860569357
            },
            {
              "reference_v": 2.0426975266128524,
              "reference_w": 0.06786517039024861,
              "sequence": "trajectory",
              "t": 14.4,
              "v": 2.042697525630876,
              "w": 0.06786516817263513
            },
            {
              "reference_v": 2.036046654209344,
              "reference_w": 0.08927721673578443,
              "sequence": "trajectory",
              "t": 14.5,
              "v": 2.036046653579868,
              "w": 0.08927721452917903
            },
            {
              "reference_v": 2.029361736054544,
              "reference_w": 0.11049948291542742,
              "sequence": "trajectory",
              "t": 14.600000000000001,
              "v": 2.029361735692552,
              "w": 0.11049948072184655
            },
            {
              "reference_v": 2.0226525843134864,
              "reference_w": 0.13153294953360234,
              "sequence": "trajectory",
              "t": 14.700000000000001,
              "v": 2.022652584156272,
              "w": 0.131532947354513
            },
            {
              "reference_v": 2.0159261754494433,
              "reference_w": 0.1523786572234222,
              "sequence": "trajectory",
              "t": 14.8,
              "v": 2.015926175444702,
              "w": 0.15237865506004417
            },
            {
              "reference_v": 2.0091874692217817,
              "reference_w": 0.17303768710922995,
              "sequence": "trajectory",
              "t": 14.9,
              "v": 2.0091874693342247,
              "w": 0.17303768496235078
            },
            {
              "reference_v": 2.0024399874458934,
              "reference_w": 0.19351114690866225,
              "sequence": "trajectory",
              "t": 15.0,
              "v": 2.0024399876472834,
              "w": 0.19351114477889575
            },
            {
              "reference_v": 1.995686223869103,
              "reference_w": 0.21380016102589727,
              "sequence": "trajectory",
              "t": 15.100000000000001,
              "v": 1.9956862241391444,
              "w": 0.21380015891365353
            },
            {
              "reference_v": 1.988927935149105,
              "reference_w": 0.23390586347410208,
              "sequence": "trajectory",
              "t": 15.200000000000001,
              "v": 1.9889279354715628,
              "w": 0.23390586137969058
            },
            {
              "reference_v": 1.9821663478982052,
              "reference_w": 0.253829392809314,
              "sequence": "trajectory",
              "t": 15.3,
              "v": 1.9821663482610385,
              "w": 0.2538293907329356
            },
            {
              "reference_v": 1.975402306365642,
              "reference_w": 0.2735718884970418,
              "sequence": "trajectory",
              "t": 15.4,
              "v": 1.9754023067597966,
              "w": 0.27357188643882013
            },
            {
              "reference_v": 1.9686363780244904,
              "reference_w": 0.2931344883021909,
              "sequence": "trajectory",
              "t": 15.5,
              "v": 1.9686363784431202,
              "w": 0.2931344862621925
            },
            {
              "reference_v": 1.961868929241628,
              "reference_w": 0.31251832641147137,
              "sequence": "trajectory",
              "t": 15.600000000000001,
              "v": 1.9618689296795497,
              "w": 0.31251832438971894
            },
            {
              "reference_v": 1.9551001796335332,
              "reference_w": 0.3317245320813571,
              "sequence": "trajectory",
              "t": 15.700000000000001,
              "v": 1.9551001800868182,
              "w": 0.33172453007784125
            },
            {
              "reference_v": 1.9483302411999532,
              "reference_w": 0.3507542286639875,
              "sequence": "trajectory",
              "t": 15.8,
              "v": 1.9483302416656318,
              "w": 0.3507542266786733
            },
            {
              "reference_v": 1.9415591465596593,
              "reference_w": 0.36960853290544327,
              "sequence": "trajectory",
              "t": 15.9,
              "v": 1.9415591470354796,
              "w": 0.3696085309382773
            },
            {
              "reference_v": 1.9347868693648134,
              "reference_w": 0.3882885544407326,
              "sequence": "trajectory",
              "t": 16.0,
              "v": 1.934786869849048,
              "w": 0.3882885524916478
            },
            {
              "reference_v": 1.928013339087995,
              "reference_w": 0.40679539543110876,
              "sequence": "trajectory",
              "t": 16.1,
              "v": 1.9280133395793362,
              "w": 0.40679539350002686
            },
            {
              "reference_v": 1.9212384517504937,
              "reference_w": 0.42513015030453827,
              "sequence": "trajectory",
              "t": 16.2,
              "v": 1.9212384522479353,
              "w": 0.42513014839137453
            },
            {
              "reference_v": 1.914462077715567,
              "reference_w": 0.4432939055710417,
              "sequence": "trajectory",
              "t": 16.3,
              "v": 1.914462078218348,
              "w": 0.443293903675704
            },
            {
              "reference_v": 1.9076840673540194,
              "reference_w": 0.4612877396924041,
              "sequence": "trajectory",
              "t": 16.400000000000002,
              "v": 1.9076840678615552,
              "w": 0.4612877378147969
            },
            {
              "reference_v": 1.90090425516312,
              "reference_w": 0.4791127229914057,
              "sequence": "trajectory",
              "t": 16.5,
              "v": 1.9009042556749598,
              "w": 0.4791127211314311
            },
            {
              "reference_v": 1.8941224627582494,
              "reference_w": 0.49676991758974126,
              "sequence": "trajectory",
              "t": 16.6,
              "v": 1.8941224632740443,
              "w": 0.4967699157472979
            },
            {
              "reference_v": 1.8873385010405472,
              "reference_w": 0.5142603773667275,
              "sequence": "trajectory",
              "t": 16.7,
              "v": 1.887338501560031,
              "w": 0.5142603755417139
            },
            {
              "reference_v": 1.8805521717604252,
              "reference_w": 0.5315851479330335,
              "sequence": "trajectory",
              "t": 16.8,
              "v": 1.8805521722833949,
              "w": 0.5315851461253458
            },
            {
              "reference_v": 1.8737632686366545,
              "reference_w": 0.5487452666151733,
              "sequence": "trajectory",
              "t": 16.900000000000002,
              "v": 1.8737632691629496,
              "w": 0.5487452648247081
            },
            {
              "reference_v": 1.8669715781472984,
              "reference_w": 0.5657417624476533,
              "sequence": "trajectory",
              "t": 17.0,
              "v": 1.8669715786767942,
              "w": 0.5657417606743074
            },
            {
              "reference_v": 1.8601768800773553,
              "reference_w": 0.5825756561704569,
              "sequence": "trajectory",
              "t": 17.1,
              "v": 1.8601768806099532,
              "w": 0.5825756544141262
            },
            {
              "reference_v": 1.853378947885097,
              "reference_w": 0.5992479602301487,
              "sequence": "trajectory",
              "t": 17.2,
              "v": 1.8533789484207286,
              "w": 0.5992479584907304
            },
            {
              "reference_v": 1.8465775489325649,
              "reference_w": 0.6157596787833328,
              "sequence": "trajectory",
              "t": 17.3,
              "v": 1.8465775494711707,
              "w": 0.6157596770607233
            },
            {
              "reference_v": 1.8397724446134343,
              "reference_w": 0.6321118077014908,
              "sequence": "trajectory",
              "t": 17.400000000000002,
              "v": 1.8397724451549708,
              "w": 0.6321118059955875
            },
            {
              "reference_v": 1.8329633904028022,
              "reference_w": 0.6483053345764881,
              "sequence": "trajectory",
              "t": 17.5,
              "v": 1.8329633909472323,
              "w": 0.6483053328871896
            },
            {
              "reference_v": 1.826150135846784,
              "reference_w": 0.664341238726193,
              "sequence": "trajectory",
              "t": 17.6,
              "v": 1.8261501363940835,
              "w": 0.6643412370533974
            },
            {
              "reference_v": 1.8193324245051854,
              "reference_w": 0.6802204911997747,
              "sequence": "trajectory",
              "t": 17.7,
              "v": 1.819332425055338,
              "w": 0.680220489543382
            },
            {
              "reference_v": 1.8125099938569056,
              "reference_w": 0.6959440547823658,
              "sequence": "trajectory",
              "t": 17.8,
              "v": 1.8125099944098964,
              "w": 0.6959440531422754
            },
            {
              "reference_v": 1.805682575175166,
              "reference_w": 0.7115128839988075,
              "sequence": "trajectory",
              "t": 17.900000000000002,
              "v": 1.805682575730987,
              "w": 0.7115128823749203
            },
            {
              "reference_v": 1.7988498933777795,
              "reference_w": 0.7269279251162791,
              "sequence": "trajectory",
              "t": 18.0,
              "v": 1.7988498939364237,
              "w": 0.7269279235084973
            },
            {
              "reference_v": 1.7920116668561663,
              "reference_w": 0.7421901161456297,
              "sequence": "trajectory",
              "t": 18.1,
              "v": 1.7920116674176298,
              "w": 0.7421901145538552
            },
            {
              "reference_v": 1.7851676072858171,
              "reference_w": 0.7573003868412568,
              "sequence": "trajectory",
              "t": 18.2,
              "v": 1.785167607850104,
              "w": 0.7573003852653932
            },
            {
              "reference_v": 1.7783174194200932,
              "reference_w": 0.7722596586994143,
              "sequence": "trajectory",
              "t": 18.3,
              "v": 1.778317419987207,
              "w": 0.7722596571393652
            },
            {
              "reference_v": 1.7714608008685988,
              "reference_w": 0.7870688449548181,
              "sequence": "trajectory",
              "t": 18.400000000000002,
              "v": 1.7714608014385431,
              "w": 0.7870688434104883
            },
            {
              "reference_v": 1.7645974418609596,
              "reference_w": 0.8017288505754511,
              "sequence": "trajectory",
              "t": 18.5,
              "v": 1.7645974424337412,
              "w": 0.8017288490467469
            },
            {
              "reference_v": 1.7577270249964658,
              "reference_w": 0.816240572255462,
              "sequence": "trajectory",
              "t": 18.6,
              "v": 1.7577270255720947,
              "w": 0.8162405707422895
            },
            {
              "reference_v": 1.7508492249797558,
              "reference_w": 0.8306048984060513,
              "sequence": "trajectory",
              "t": 18.7,
              "v": 1.7508492255582406,
              "w": 0.8306048969083186
            },
            {
              "reference_v": 1.7439637083424895,
              "reference_w": 0.8448227091442603,
              "sequence": "trajectory",
              "t": 18.8,
              "v": 1.743963708923842,
              "w": 0.8448227076618752
            },
            {
              "reference_v": 1.737070133150826,
              "reference_w": 0.8588948762795472,
              "sequence": "trajectory",
              "t": 18.900000000000002,
              "v": 1.7370701337350594,
              "w": 0.8588948748124188
            },
            {
              "reference_v": 1.7301681486983278,
              "reference_w": 0.8728222632980638,
              "sequence": "trajectory",
              "t": 19.0,
              "v": 1.7301681492854588,
              "w": 0.8728222618461026
            },
            {
              "reference_v": 1.7232573951838326,
              "reference_w": 0.8866057253445239,
              "sequence": "trajectory",
              "t": 19.1,
              "v": 1.7232573957738793,
              "w": 0.8866057239076403
            },
            {
              "reference_v": 1.7163375033736967,
              "reference_w": 0.9002461092015517,
              "sequence": "trajectory",
              "t": 19.200000000000003,
              "v": 1.7163375039666764,
              "w": 0.9002461077796574
            },
            {
              "reference_v": 1.7094080942477388,
              "reference_w": 0.9137442532664088,
              "sequence": "trajectory",
              "t": 19.3,
              "v": 1.7094080948436703,
              "w": 0.9137442518594172
            },
            {
              "reference_v": 1.702468778628123,
              "reference_w": 0.9271009875249795,
              "sequence": "trajectory",
              "t": 19.400000000000002,
              "v": 1.7024687792270279,
              "w": 0.9271009861328035
            },
            {
              "reference_v": 1.695519156790342,
              "reference_w": 0.9403171335228845,
              "sequence": "trajectory",
              "t": 19.5,
              "v": 1.6955191573922426,
              "w": 0.940317132145439
            },
            {
              "reference_v": 1.6885588180553572,
              "reference_w": 0.953393504333612,
              "sequence": "trajectory",
              "t": 19.6,
              "v": 1.6885588186602785,
              "w": 0.9533935029708118
            },
            {
              "reference_v": 1.6815873403619068,
              "reference_w": 0.9663309045235126,
              "sequence": "trajectory",
              "t": 19.700000000000003,
              "v": 1.6815873409698743,
              "w": 0.966330903175274
            },
            {
              "reference_v": 1.6746042898178801,
              "reference_w": 0.9791301301135289,
              "sequence": "trajectory",
              "t": 19.8,
              "v": 1.6746042904289218,
              "w": 0.9791301287797698
            },
            {
              "reference_v": 1.6676092202295951,
              "reference_w": 0.9917919685375048,
              "sequence": "trajectory",
              "t": 19.900000000000002,
              "v": 1.66760922084374,
              "w": 0.9917919672181426
            },
            {
              "reference_v": 1.6606016726077135,
              "reference_w": 1.0043171985969097,
              "sequence": "trajectory",
              "t": 20.0,
              "v": 1.6606016732249926,
              "w": 1.0043171972918636
            },
            {
              "reference_v": 1.5798761360053508,
              "reference_w": 1.0164044902987084,
              "sequence": "trajectory",
              "t": 20.1,
              "v": 1.5798761362153655,
              "w": 1.0164044889004937
            },
            {
              "reference_v": 1.5093194009199193,
              "reference_w": 1.02781368580174,
              "sequence": "trajectory",
              "t": 20.200000000000003,
              "v": 1.509319400950491,
              "w": 1.0278136843577708
            },
            {
              "reference_v": 1.4462123988454405,
              "reference_w": 1.0386186689577515,
              "sequence": "trajectory",
              "t": 20.3,
              "v": 1.4462123988350652,
              "w": 1.0386186674927438
            },
            {
              "reference_v": 1.3886515459435909,
              "reference_w": 1.0488746803410605,
              "sequence": "trajectory",
              "t": 20.400000000000002,
              "v": 1.3886515459759543,
              "w": 1.0488746788687882
            },
            {
              "reference_v": 1.335250923942648,
              "reference_w": 1.058623643131738,
              "sequence": "trajectory",
              "t": 20.5,
              "v": 1.3352509240684889,
              "w": 1.0586236416603494
            },
            {
              "reference_v": 1.2849652663928195,
              "reference_w": 1.067897611772663,
              "sequence": "trajectory",
              "t": 20.6,
              "v": 1.284965266643006,
              "w": 1.0678976103073015
            },
            {
              "reference_v": 1.236979594053816,
              "reference_w": 1.0767210780522318,
              "sequence": "trajectory",
              "t": 20.700000000000003,
              "v": 1.236979594447377,
              "w": 1.076721076596347
            },
            {
              "reference_v": 1.1906374566758544,
              "reference_w": 1.0851125498487326,
              "sequence": "trajectory",
              "t": 20.8,
              "v": 1.1906374572248426,
              "w": 1.085112548404799
            },
            {
              "reference_v": 1.1453924367665267,
              "reference_w": 1.0930856479460758,
              "sequence": "trajectory",
              "t": 20.900000000000002,
              "v": 1.1453924374789648,
              "w": 1.0930856465160028
            },
            {
              "reference_v": 1.1007741117796594,
              "reference_w": 1.1006498712562205,
              "sequence": "trajectory",
              "t": 21.0,
              "v": 1.1007741126614043,
              "w": 1.1006498698415845
            },
            {
              "reference_v": 1.0563632066871111,
              "reference_w": 1.1078111251167206,
              "sequence": "trajectory",
              "t": 21.1,
              "v": 1.0563632077430294,
              "w": 1.1078111237189245
            },
            {
              "reference_v": 1.0117726589956855,
              "reference_w": 1.114572073392739,
              "sequence": "trajectory",
              "t": 21.200000000000003,
              "v": 1.0117726602305164,
              "w": 1.1145720720131058
            },
            {
              "reference_v": 0.9666324772122417,
              "reference_w": 1.120932353613779,
              "sequence": "trajectory",
              "t": 21.3,
              "v": 0.9666324786309078,
              "w": 1.120932352253593
            },
            {
              "reference_v": 0.9205769682489668,
              "reference_w": 1.1268886802283455,
              "sequence": "trajectory",
              "t": 21.400000000000002,
              "v": 0.9205769698571769,
              "w": 1.1268886788889452
            },
            {
              "reference_v": 0.873233336271713,
              "reference_w": 1.1324348513783438,
              "sequence": "trajectory",
              "t": 21.5,
              "v": 0.8732333380762775,
              "w": 1.1324348500611492
            },
            {
              "reference_v": 0.8242109261626889,
              "reference_w": 1.1375616677001088,
              "sequence": "trajectory",
              "t": 21.6,
              "v": 0.8242109281715866,
              "w": 1.137561666406676
            },
            {
              "reference_v": 0.7730905663800166,
              "reference_w": 1.1422567665761272,
              "sequence": "trajectory",
              "t": 21.700000000000003,
              "v": 0.7730905686037555,
              "w": 1.1422567653081934
            },
            {
              "reference_v": 0.7194136046467903,
              "reference_w": 1.146504371460507,
              "sequence": "trajectory",
              "t": 21.8,
              "v": 0.71941360709728,
              "w": 1.1465043702200641
            },
            {
              "reference_v": 0.662670364456857,
              "reference_w": 1.1502849531882806,
              "sequence": "trajectory",
              "t": 21.900000000000002,
              "v": 0.6626703671518506,
              "w": 1.1502849519777523
            },
            {
              "reference_v": 0.6022879234090249,
              "reference_w": 1.153574798678674,
              "sequence": "trajectory",
              "t": 22.0,
              "v": 0.6022879263674474,
              "w": 1.1535747975004356
            },
            {
              "reference_v": 0.5376173826132505,
              "reference_w": 1.1563454826618782,
              "sequence": "trajectory",
              "t": 22.1,
              "v": 0.5376173858672415,
              "w": 1.1563454815196392
            },
            {
              "reference_v": 0.4679212443429958,
              "reference_w": 1.158563241079537,
              "sequence": "trajectory",
              "t": 22.200000000000003,
              "v": 0.4679212479299612,
              "w": 1.1585632399766632
            },
            {
              "reference_v": 0.3923622698810169,
              "reference_w": 1.1601882524753124,
              "sequence": "trajectory",
              "t": 22.3,
              "v": 0.3923622738597361,
              "w": 1.160188251416363
            },
            {
              "reference_v": 0.3099964395594828,
              "reference_w": 1.1611738491983845,
              "sequence": "trajectory",
              "t": 22.400000000000002,
              "v": 0.3099964440119921,
              "w": 1.161173848188489
            },
            {
              "reference_v": 0.2197746380754267,
              "reference_w": 1.1614657083829323,
              "sequence": "trajectory",
              "t": 22.5,
              "v": 0.21977464311877395,
              "w": 1.16146570742784
            },
            {
              "reference_v": 0.12056073626343056,
              "reference_w": 1.161001120604832,
              "sequence": "trajectory",
              "t": 22.6,
              "v": 0.12056074206177063,
              "w": 1.1610011197106274
            },
            {
              "reference_v": 0.011178034749672099,
              "reference_w": 1.1597085109700376,
              "sequence": "trajectory",
              "t": 22.700000000000003,
              "v": 0.01117804152580466,
              "w": 1.159708510142575
            },
            {
              "reference_v": -0.10949869741443685,
              "reference_w": 1.1575075023646615,
              "sequence": "trajectory",
              "t": 22.8,
              "v": -0.10949868937453347,
              "w": 1.1575075016086604
            },
            {
              "reference_v": -0.24238368700544488,
              "reference_w": 1.1543099661966518,
              "sequence": "trajectory",
              "t": 22.900000000000002,
              "v": -0.24238367736688599,
              "w": 1.1543099655145936
            },
            {
              "reference_v": -0.3879314470595887,
              "reference_w": 1.1500226823911013,
              "sequence": "trajectory",
              "t": 23.0,
              "v": -0.38793143548745,
              "w": 1.1500226817825265
            },
            {
              "reference_v": -0.5457909148100482,
              "reference_w": 1.1445523574101266,
              "sequence": "trajectory",
              "t": 23.1,
              "v": -0.5457909010622222,
              "w": 1.1445523568725473
            },
            {
              "reference_v": -0.7143938347396737,
              "reference_w": 1.1378136718280716,
              "sequence": "trajectory",
              "t": 23.200000000000003,
              "v": -0.7143938187796904,
              "w": 1.1378136713609202
            },
            {
              "reference_v": -0.8905813577751509,
              "reference_w": 1.1297405054958793,
              "sequence": "trajectory",
              "t": 23.3,
              "v": -0.890581339814037,
              "w": 1.129740505107355
            },
            {
              "reference_v": -1.0694602443514216,
              "reference_w": 1.1202993034431474,
              "sequence": "trajectory",
              "t": 23.400000000000002,
              "v": -1.0694602246677798,
              "w": 1.1202993031556463
            },
            {
              "reference_v": -1.2447145882208988,
              "reference_w": 1.1095018200456526,
              "sequence": "trajectory",
              "t": 23.5,
              "v": -1.244714566692113,
              "w": 1.1095018198918964
            },
            {
              "reference_v": -1.4094828063649265,
              "reference_w": 1.0974130329691132,
              "sequence": "trajectory",
              "t": 23.6,
              "v": -1.4094827819590547,
              "w": 1.097413032975699
            },
            {
              "reference_v": -1.557621504255832,
              "reference_w": 1.0841502368384184,
              "sequence": "trajectory",
              "t": 23.700000000000003,
              "v": -1.5576214750485227,
              "w": 1.0841502370074665
            },
            {
              "reference_v": -1.684887512178188,
              "reference_w": 1.0698720259705532,
              "sequence": "trajectory",
              "t": 23.8,
              "v": -1.684887476220333,
              "w": 1.0698720262775898
            },
            {
              "reference_v": -1.7895466979593686,
              "reference_w": 1.054759954890043,
              "sequence": "trajectory",
              "t": 23.900000000000002,
              "v": -1.7895466545173555,
              "w": 1.054759955302356
            },
            {
              "reference_v": -1.8722300264955176,
              "reference_w": 1.0389984888032147,
              "sequence": "trajectory",
              "t": 24.0,
              "v": -1.8722299767209567,
              "w": 1.0389984893021516
            },
            {
              "reference_v": -1.9352484651573416,
              "reference_w": 1.022758625135832,
              "sequence": "trajectory",
              "t": 24.1,
              "v": -1.935248411756416,
              "w": 1.022758625725673
            },
            {
              "reference_v": -1.9817527626629206,
              "reference_w": 1.0061879543487802,
              "sequence": "trajectory",
              "t": 24.200000000000003,
              "v": -1.9817527089364275,
              "w": 1.0061879550498714
            },
            {
              "reference_v": -2.0150389946341845,
              "reference_w": 0.9894070417630065,
              "sequence": "trajectory",
              "t": 24.3,
              "v": -2.015038943545103,
              "w": 0.9894070425987088
            },
            {
              "reference_v": -2.03811550348212,
              "reference_w": 0.9725103469938242,
              "sequence": "trajectory",
              "t": 24.400000000000002,
              "v": -2.0381154571292406,
              "w": 0.9725103479803066
            },
            {
              "reference_v": -2.053507564388395,
              "reference_w": 0.9555695988382072,
              "sequence": "trajectory",
              "t": 24.5,
              "v": -2.053507523903252,
              "w": 0.955569599980279
            },
            {
              "reference_v": -2.063221765301155,
              "reference_w": 0.9386380134135507,
              "sequence": "trajectory",
              "t": 24.6,
              "v": -2.0632217310022773,
              "w": 0.9386380147052726
            },
            {
              "reference_v": -2.0687947202035866,
              "reference_w": 0.9217543896698072,
              "sequence": "trajectory",
              "t": 24.700000000000003,
              "v": -2.068794691845056,
              "w": 0.9217543910974495
            },
            {
              "reference_v": -2.0713740138602286,
              "reference_w": 0.9049466353898189,
              "sequence": "trajectory",
              "t": 24.8,
              "v": -2.0713739908683935,
              "w": 0.9049466369353035
            },
            {
              "reference_v": -2.071802275770131,
              "reference_w": 0.8882345996176612,
              "sequence": "trajectory",
              "t": 24.900000000000002,
              "v": -2.071802257425007,
              "w": 0.8882346012614027
            },
            {
              "reference_v": -2.0706912344403006,
              "reference_w": 0.8716322515670664,
              "sequence": "trajectory",
              "t": 25.0,
              "v": -2.0706912199960428,
              "w": 0.8716322532899388
            },
            {
              "reference_v": -2.0684817033597747,
              "reference_w": 0.8551493104477107,
              "sequence": "trajectory",
              "t": 25.1,
              "v": -2.0684816921172287,
              "w": 0.8551493122322665
            },
            {
              "reference_v": -2.0654898533191846,
              "reference_w": 0.8387924423099311,
              "sequence": "trajectory",
              "t": 25.200000000000003,
              "v": -2.0654898446587673,
              "w": 0.8387924441409044
            },
            {
              "reference_v": -2.0619418373106546,
              "reference_w": 0.8225661283476225,
              "sequence": "trajectory",
              "t": 25.3,
              "v": -2.061941830705394,
              "w": 0.8225661302121019
            },
            {
              "reference_v": -2.057999199729955,
              "reference_w": 0.8064732899162738,
              "sequence": "trajectory",
              "t": 25.400000000000002,
              "v": -2.0579991947433895,
              "w": 0.8064732918035867
            },
            {
              "reference_v": -2.0537772889272197,
              "reference_w": 0.7905157362160177,
              "sequence": "trajectory",
              "t": 25.5,
              "v": -2.053777285205286,
              "w": 0.7905157381175066
            },
            {
              "reference_v": -2.049358491942771,
              "reference_w": 0.7746944840232686,
              "sequence": "trajectory",
              "t": 25.6,
              "v": -2.0493584892026555,
              "w": 0.7746944859320152
            },
            {
              "reference_v": -2.0448016993384726,
              "reference_w": 0.7590099856995033,
              "sequence": "trajectory",
              "t": 25.700000000000003,
              "v": -2.0448016973568173,
              "w": 0.759009987610041
            },
            {
              "reference_v": -2.0401490537398312,
              "reference_w": 0.7434622917083338,
              "sequence": "trajectory",
              "t": 25.8,
              "v": -2.040149052341805,
              "w": 0.7434622936163854
            },
            {
              "reference_v": -2.0354307541697563,
              "reference_w": 0.7280511664745498,
              "sequence": "trajectory",
              "t": 25.900000000000002,
              "v": -2.0354307532193894,
              "w": 0.728051168376796
            },
            {
              "reference_v": -2.0306684744336527,
              "reference_w": 0.7127761710365437,
              "sequence": "trajectory",
              "t": 26.0,
              "v": -2.030668473825565,
              "w": 0.7127761729304212
            },
            {
              "reference_v": -2.025877795782881,
              "reference_w": 0.6976367220694121,
              "sequence": "trajectory",
              "t": 26.1,
              "v": -2.0258777954361182,
              "w": 0.6976367239529676
            },
            {
              "reference_v": -2.0210699392633793,
              "reference_w": 0.6826321340865907,
              "sequence": "trajectory",
              "t": 26.200000000000003,
              "v": -2.021069939115302,
              "w": 0.6826321359583284
            },
            {
              "reference_v": -2.016253000618165,
              "reference_w": 0.6677616496559191,
              "sequence": "trajectory",
              "t": 26.3,
              "v": -2.016253000623725,
              "w": 0.6677616515147913
            },
            {
              "reference_v": -2.0114328317325545,
              "reference_w": 0.6530244610665638,
              "sequence": "trajectory",
              "t": 26.400000000000002,
              "v": -2.0114328318525896,
              "w": 0.6530244629116652
            },
            {
              "reference_v": -2.006613670673,
              "reference_w": 0.6384197258881217,
              "sequence": "trajectory",
              "t": 26.5,
              "v": -2.00661367087967,
              "w": 0.6384197277188379
            },
            {
              "reference_v": -2.0017985927781763,
              "reference_w": 0.6239465781613681,
              "sequence": "trajectory",
              "t": 26.6,
              "v": -2.001798593053058,
              "w": 0.623946579977333
            },
            {
              "reference_v": -1.996989834156948,
              "reference_w": 0.6096041364583216,
              "sequence": "trajectory",
              "t": 26.700000000000003,
              "v": -1.9969898344825292,
              "w": 0.6096041382591855
            },
            {
              "reference_v": -1.9921890240682802,
              "reference_w": 0.5953915096946083,
              "sequence": "trajectory",
              "t": 26.8,
              "v": -1.992189024432275,
              "w": 0.5953915114801583
            },
            {
              "reference_v": -1.9873973521731017,
              "reference_w": 0.5813078013265403,
              "sequence": "trajectory",
              "t": 26.900000000000002,
              "v": -1.9873973525667237,
              "w": 0.5813078030966572
            },
            {
              "reference_v": -1.9826156891139115,
              "reference_w": 0.567352112384138,
              "sequence": "trajectory",
              "t": 27.0,
              "v": -1.9826156895299605,
              "w": 0.5673521141387418
            },
            {
              "reference_v": -1.9778446736059099,
              "reference_w": 0.5535235436641883,
              "sequence": "trajectory",
              "t": 27.1,
              "v": -1.977844674038964,
              "w": 0.5535235454032467
            },
            {
              "reference_v": -1.9730847754598344,
              "reference_w": 0.539821197316208,
              "sequence": "trajectory",
              "t": 27.200000000000003,
              "v": -1.9730847759058396,
              "w": 0.5398211990397243
            },
            {
              "reference_v": -1.968336341270152,
              "reference_w": 0.5262441779886529,
              "sequence": "trajectory",
              "t": 27.3,
              "v": -1.9683363417260198,
              "w": 0.5262441796966552
            },
            {
              "reference_v": -1.9635996275979337,
              "reference_w": 0.5127915936560867,
              "sequence": "trajectory",
              "t": 27.400000000000002,
              "v": -1.963599628061308,
              "w": 0.5127915953486237
            },
            {
              "reference_v": -1.958874825115976,
              "reference_w": 0.4994625562144807,
              "sequence": "trajectory",
              "t": 27.5,
              "v": -1.9588748255850585,
              "w": 0.49946255789161426
            },
            {
              "reference_v": -1.9541620762101128,
              "reference_w": 0.48625618190767983,
              "sequence": "trajectory",
              "t": 27.6,
              "v": -1.954162076683531,
              "w": 0.4862561835694839
            },
            {
              "reference_v": -1.9494614878338967,
              "reference_w": 0.47317159163074984,
              "sequence": "trajectory",
              "t": 27.700000000000003,
              "v": -1.9494614883105994,
              "w": 0.47317159327730623
            },
            {
              "reference_v": -1.9447731409139866,
              "reference_w": 0.4602079111433713,
              "sequence": "trajectory",
              "t": 27.8,
              "v": -1.944773141393166,
              "w": 0.4602079127747673
            },
            {
              "reference_v": -1.9400970972444649,
              "reference_w": 0.44736427121741945,
              "sequence": "trajectory",
              "t": 27.900000000000002,
              "v": -1.9400970977254988,
              "w": 0.44736427283374786
            },
            {
              "reference_v": -1.9354334045497934,
              "reference_w": 0.4346398077363208,
              "sequence": "trajectory",
              "t": 28.0,
              "v": -1.9354334050322068,
              "w": 0.4346398093376771
            },
            {
              "reference_v": -1.9307821002097405,
              "reference_w": 0.4220336617590138,
              "sequence": "trajectory",
              "t": 28.1,
              "v": -1.9307821006931702,
              "w": 0.4220336633454966
            },
            {
              "reference_v": -1.9261432140049524,
              "reference_w": 0.4095449795579149,
              "sequence": "trajectory",
              "t": 28.200000000000003,
              "v": -1.926143214489109,
              "w": 0.409544981129624
            },
            {
              "reference_v": -1.9215167701443783,
              "reference_w": 0.39717291263775734,
              "sequence": "trajectory",
              "t": 28.3,
              "v": -1.9215167706290368,
              "w": 0.3971729141947931
            },
            {
              "reference_v": -1.9169027887652401,
              "reference_w": 0.38491661774035457,
              "sequence": "trajectory",
              "t": 28.400000000000002,
              "v": -1.9169027892502255,
              "w": 0.38491661928281923
            },
            {
              "reference_v": -1.9123012870448435,
              "reference_w": 0.3727752568390057,
              "sequence": "trajectory",
              "t": 28.5,
              "v": -1.912301287530017,
              "w": 0.3727752583670008
            },
            {
              "reference_v": -1.9077122800262596,
              "reference_w": 0.3607479971252624,
              "sequence": "trajectory",
              "t": 28.6,
              "v": -1.9077122805115097,
              "w": 0.3607479986388906
            },
            {
              "reference_v": -1.903135781232723,
              "reference_w": 0.348834010990089,
              "sequence": "trajectory",
              "t": 28.700000000000003,
              "v": -1.9031357817179586,
              "w": 0.34883401248945245
            },
            {
              "reference_v": -1.8985718031257366,
              "reference_w": 0.33703247600089353,
              "sequence": "trajectory",
              "t": 28.8,
              "v": -1.8985718036108838,
              "w": 0.3370324774860938
            },
            {
              "reference_v": -1.8940203574473633,
              "reference_w": 0.32534257487553736,
              "sequence": "trajectory",
              "t": 28.900000000000002,
              "v": -1.8940203579323618,
              "w": 0.3253425763466765
            },
            {
              "reference_v": -1.8894814554765493,
              "reference_w": 0.3137634954541457,
              "sequence": "trajectory",
              "t": 29.0,
              "v": -1.889481455961349,
              "w": 0.3137634969113249
            },
            {
              "reference_v": -1.8849551082215228,
              "reference_w": 0.3022944306693154,
              "sequence": "trajectory",
              "t": 29.1,
              "v": -1.8849551087060825,
              "w": 0.3022944321126359
            },
            {
              "reference_v": -1.8804413265645832,
              "reference_w": 0.29093457851518334,
              "sequence": "trajectory",
              "t": 29.200000000000003,
              "v": -1.8804413270488665,
              "w": 0.29093457994474575
            },
            {
              "reference_v": -1.8759401213713605,
              "reference_w": 0.2796831420156829,
              "sequence": "trajectory",
              "t": 29.3,
              "v": -1.8759401218553353,
              "w": 0.2796831434315868
            },
            {
              "reference_v": -1.8714515035735289,
              "reference_w": 0.2685393291922423,
              "sequence": "trajectory",
              "t": 29.400000000000002,
              "v": -1.8714515040571666,
              "w": 0.2685393305945876
            },
            {
              "reference_v": -1.8669754842316413,
              "reference_w": 0.25750235303111696,
              "sequence": "trajectory",
              "t": 29.5,
              "v": -1.8669754847149151,
              "w": 0.25750235442000213
            },
            {
              "reference_v": -1.8625120745830566,
              "reference_w": 0.24657143145048482,
              "sequence": "trajectory",
              "t": 29.6,
              "v": -1.862512075065943,
              "w": 0.24657143282600869
            },
            {
              "reference_v": -1.8580612860786738,
              "reference_w": 0.23574578726742318,
              "sequence": "trajectory",
              "t": 29.700000000000003,
              "v": -1.8580612865611503,
              "w": 0.23574578862968348
            },
            {
              "reference_v": -1.8536231304112376,
              "reference_w": 0.22502464816483353,
              "sequence": "trajectory",
              "t": 29.8,
              "v": -1.853623130893282,
              "w": 0.22502464951392714
            },
            {
              "reference_v": -1.849197619537288,
              "reference_w": 0.214407246658379,
              "sequence": "trajectory",
              "t": 29.900000000000002,
              "v": -1.8491976200188815,
              "w": 0.21440724799440294
            },
            {
              "reference_v": -1.8447847656943246,
              "reference_w": 0.2038928200634811,
              "sequence": "trajectory",
              "t": 30.0,
              "v": -1.8447847661754493,
              "w": 0.20389282138653111
            },
            {
              "reference_v": -1.8403845814143343,
              "reference_w": 0.19348061046239973,
              "sequence": "trajectory",
              "t": 30.1,
              "v": -1.8403845818949736,
              "w": 0.19348061177257178
            },
            {
              "reference_v": -1.8359970795345744,
              "reference_w": 0.18316986467143268,
              "sequence": "trajectory",
              "t": 30.200000000000003,
              "v": -1.8359970800147118,
              "w": 0.18316986596882165
            },
            {
              "reference_v": -1.8316222732062648,
              "reference_w": 0.17295983420824285,
              "sequence": "trajectory",
              "t": 30.3,
              "v": -1.831622273685884,
              "w": 0.17295983549294275
            },
            {
              "reference_v": -1.8272601759016935,
              "reference_w": 0.16284977525933175,
              "sequence": "trajectory",
              "t": 30.400000000000002,
              "v": -1.8272601763807768,
              "w": 0.16284977653143667
            },
            {
              "reference_v": -1.8229108014201096,
              "reference_w": 0.15283894864767233,
              "sequence": "trajectory",
              "t": 30.5,
              "v": -1.8229108018986375,
              "w": 0.15283894990727498
            },
            {
              "reference_v": -1.8185741638926856,
              "reference_w": 0.14292661980049953,
              "sequence": "trajectory",
              "t": 30.6,
              "v": -1.8185741643706403,
              "w": 0.1429266210476928
            },
            {
              "reference_v": -1.8142502777867757,
              "reference_w": 0.1331120587172754,
              "sequence": "trajectory",
              "t": 30.700000000000003,
              "v": -1.814250278264142,
              "w": 0.1331120599521513
            },
            {
              "reference_v": -1.8099391579096284,
              "reference_w": 0.12339453993782316,
              "sequence": "trajectory",
              "t": 30.8,
              "v": -1.8099391583863926,
              "w": 0.12339454116047287
            },
            {
              "reference_v": -1.8056408194116755,
              "reference_w": 0.11377334251063707,
              "sequence": "trajectory",
              "t": 30.900000000000002,
              "v": -1.8056408198878213,
              "w": 0.11377334372115183
            },
            {
              "reference_v": -1.8013552777894923,
              "reference_w": 0.10424774996137282,
              "sequence": "trajectory",
              "t": 31.0,
              "v": -1.8013552782649969,
              "w": 0.1042477511598423
            },
            {
              "reference_v": -1.7970825488884719,
              "reference_w": 0.09481705026151005,
              "sequence": "trajectory",
              "t": 31.1,
              "v": -1.7970825493633302,
              "w": 0.09481705144802477
            },
            {
              "reference_v": -1.7928226489053702,
              "reference_w": 0.08548053579720215,
              "sequence": "trajectory",
              "t": 31.200000000000003,
              "v": -1.7928226493795767,
              "w": 0.08548053697185164
            },
            {
              "reference_v": -1.7885755943906476,
              "reference_w": 0.07623750333830014,
              "sequence": "trajectory",
              "t": 31.3,
              "v": -1.7885755948641768,
              "w": 0.07623750450117238
            },
            {
              "reference_v": -1.7843414022506376,
              "reference_w": 0.06708725400755487,
              "sequence": "trajectory",
              "t": 31.400000000000002,
              "v": -1.7843414027234699,
              "w": 0.0670872551587381
            },
            {
              "reference_v": -1.7801200897496758,
              "reference_w": 0.05802909325000368,
              "sequence": "trajectory",
              "t": 31.5,
              "v": -1.7801200902218004,
              "w": 0.05802909438958533
            },
            {
              "reference_v": -1.775911674512148,
              "reference_w": 0.0490623308025317,
              "sequence": "trajectory",
              "t": 31.6,
              "v": -1.7759116749835409,
              "w": 0.049062331930598724
            },
            {
              "reference_v": -1.7717161745243748,
              "reference_w": 0.04018628066361263,
              "sequence": "trajectory",
              "t": 31.700000000000003,
              "v": -1.7717161749950365,
              "w": 0.040186281780252096
            },
            {
              "reference_v": -1.7675336081365682,
              "reference_w": 0.031400261063229365,
              "sequence": "trajectory",
              "t": 31.8,
              "v": -1.7675336086064926,
              "w": 0.03140026216852727
            },
            {
              "reference_v": -1.7633639940646455,
              "reference_w": 0.022703594432968627,
              "sequence": "trajectory",
              "t": 31.900000000000002,
              "v": -1.7633639945337993,
              "w": 0.022703595527009936
            },
            {
              "reference_v": -1.7592073513919364,
              "reference_w": 0.014095607376292493,
              "sequence": "trajectory",
              "t": 32.0,
              "v": -1.7592073518603109,
              "w": 0.014095608459162039
            },
            {
              "reference_v": -1.755063699571007,
              "reference_w": 0.005575630638987805,
              "sequence": "trajectory",
              "t": 32.1,
              "v": -1.7550637000385751,
              "w": 0.0055756317107697444
            },
            {
              "reference_v": -1.7509330584252425,
              "reference_w": -0.002857000920213038,
              "sequence": "trajectory",
              "t": 32.2,
              "v": -1.7509330588920198,
              "w": -0.0028569998594336595
            },
            {
              "reference_v": -1.7468154481506335,
              "reference_w": -0.011202948358830456,
              "sequence": "trajectory",
              "t": 32.300000000000004,
              "v": -1.7468154486165957,
              "w": -0.011202947308970718
            },
            {
              "reference_v": -1.7427108893172543,
              "reference_w": -0.01946286867967137,
              "sequence": "trajectory",
              "t": 32.4,
              "v": -1.7427108897823775,
              "w": -0.019462867640649407
            },
            {
              "reference_v": -1.738619402870852,
              "reference_w": -0.02763741485968725,
              "sequence": "trajectory",
              "t": 32.5,
              "v": -1.7386194033351234,
              "w": -0.02763741383142012
            },
            {
              "reference_v": -1.7345410101343834,
              "reference_w": -0.035727235878655096,
              "sequence": "trajectory",
              "t": 32.6,
              "v": -1.7345410105977923,
              "w": -0.03572723486106085
            },
            {
              "reference_v": -1.7304757328094686,
              "reference_w": -0.0437329767476946,
              "sequence": "trajectory",
              "t": 32.7,
              "v": -1.7304757332720182,
              "w": -0.04373297574069127
            },
            {
              "reference_v": -1.7264235929778853,
              "reference_w": -0.05165527853760893,
              "sequence": "trajectory",
              "t": 32.800000000000004,
              "v": -1.7264235934395407,
              "w": -0.05165527754111653
            },
            {
              "reference_v": -1.7223846131028382,
              "reference_w": -0.059494778407062875,
              "sequence": "trajectory",
              "t": 32.9,
              "v": -1.722384613563591,
              "w": -0.05949477742100141
            },
            {
              "reference_v": -1.7183588160303975,
              "reference_w": -0.06725210963058648,
              "sequence": "trajectory",
              "t": 33.0,
              "v": -1.718358816490231,
              "w": -0.06725210865487567
            },
            {
              "reference_v": -1.7143462249907244,
              "reference_w": -0.07492790162641157,
              "sequence": "trajectory",
              "t": 33.1,
              "v": -1.7143462254496462,
              "w": -0.07492790066097121
            },
            {
              "reference_v": -1.7103468635994092,
              "reference_w": -0.08252277998413951,
              "sequence": "trajectory",
              "t": 33.2,
              "v": -1.710346864057385,
              "w": -0.08252277902889164
            },
            {
              "reference_v": -1.7063607558585305,
              "reference_w": -0.09003736649224915,
              "sequence": "trajectory",
              "t": 33.300000000000004,
              "v": -1.706360756315551,
              "w": -0.09003736554711518
            },
            {
              "reference_v": -1.7023879261578874,
              "reference_w": -0.09747227916542879,
              "sequence": "trajectory",
              "t": 33.4,
              "v": -1.702387926613939,
              "w": -0.09747227823033132
            },
            {
              "reference_v": -1.6984283992760307,
              "reference_w": -0.10482813227175146,
              "sequence": "trajectory",
              "t": 33.5,
              "v": -1.6984283997311151,
              "w": -0.10482813134661186
            },
            {
              "reference_v": -1.6944822003813527,
              "reference_w": -0.11210553635967511,
              "sequence": "trajectory",
              "t": 33.6,
              "v": -1.6944822008354405,
              "w": -0.11210553544441716
            },
            {
              "reference_v": -1.6905493550329553,
              "reference_w": -0.11930509828489064,
              "sequence": "trajectory",
              "t": 33.7,
              "v": -1.6905493554860338,
              "w": -0.11930509737943783
            },
            {
              "reference_v": -1.6866298891816036,
              "reference_w": -0.1264274212369969,
              "sequence": "trajectory",
              "t": 33.800000000000004,
              "v": -1.6866298896336702,
              "w": -0.12642742034127272
            },
            {
              "reference_v": -1.6827238291705757,
              "reference_w": -0.1334731047660144,
              "sequence": "trajectory",
              "t": 33.9,
              "v": -1.6827238296216185,
              "w": -0.13347310387994368
            },
            {
              "reference_v": -1.6788312017364093,
              "reference_w": -0.14044274480873994,
              "sequence": "trajectory",
              "t": 34.0,
              "v": -1.6788312021864071,
              "w": -0.1404427439322474
            },
            {
              "reference_v": -1.6749520340095876,
              "reference_w": -0.1473369337149339,
              "sequence": "trajectory",
              "t": 34.1,
              "v": -1.6749520344585218,
              "w": -0.14733693284794516
            },
            {
              "reference_v": -1.6710863535151472,
              "reference_w": -0.1541562602733509,
              "sequence": "trajectory",
              "t": 34.2,
              "v": -1.671086353963029,
              "w": -0.15415625941579067
            },
            {
              "reference_v": -1.6672341881733241,
              "reference_w": -0.16090130973760125,
              "sequence": "trajectory",
              "t": 34.300000000000004,
              "v": -1.6672341886201258,
              "w": -0.1609013088893964
            },
            {
              "reference_v": -1.6633955662998994,
              "reference_w": -0.16757266385186181,
              "sequence": "trajectory",
              "t": 34.4,
              "v": -1.663395566745609,
              "w": -0.16757266301293944
            },
            {
              "reference_v": -1.6595705166066657,
              "reference_w": -0.17417090087641912,
              "sequence": "trajectory",
              "t": 34.5,
              "v": -1.6595705170512647,
              "w": -0.17417090004670613
            },
            {
              "reference_v": -1.6557590682016747,
              "reference_w": -0.18069659561305418,
              "sequence": "trajectory",
              "t": 34.6,
              "v": -1.6557590686451713,
              "w": -0.18069659479247707
            },
            {
              "reference_v": -1.6519612505895531,
              "reference_w": -0.18715031943026425,
              "sequence": "trajectory",
              "t": 34.7,
              "v": -1.6519612510319177,
              "w": -0.1871503186187519
            },
            {
              "reference_v": -1.6481770936715086,
              "reference_w": -0.19353264028833383,
              "sequence": "trajectory",
              "t": 34.800000000000004,
              "v": -1.6481770941127285,
              "w": -0.19353263948581462
            },
            {
              "reference_v": -1.6444066277454217,
              "reference_w": -0.1998441227642372,
              "sequence": "trajectory",
              "t": 34.9,
              "v": -1.6444066281854968,
              "w": -0.19984412197063978
            },
            {
              "reference_v": -1.6406498835058065,
              "reference_w": -0.20608532807638605,
              "sequence": "trajectory",
              "t": 35.0,
              "v": -1.6406498839447188,
              "w": -0.20608532729163945
            },
            {
              "reference_v": -1.636906892043594,
              "reference_w": -0.2122568141092176,
              "sequence": "trajectory",
              "t": 35.1,
              "v": -1.6369068924813297,
              "w": -0.2122568133332516
            },
            {
              "reference_v": -1.633177684845891,
              "reference_w": -0.2183591354376247,
              "sequence": "trajectory",
              "t": 35.2,
              "v": -1.6331776852824331,
              "w": -0.21835913467036963
            },
            {
              "reference_v": -1.6294622937955723,
              "reference_w": -0.22439284335122817,
              "sequence": "trajectory",
              "t": 35.300000000000004,
              "v": -1.6294622942309263,
              "w": -0.22439284259261363
            },
            {
              "reference_v": -1.625760751170871,
              "reference_w": -0.23035848587848548,
              "sequence": "trajectory",
              "t": 35.4,
              "v": -1.6257607516050105,
              "w": -0.2303584851284435
            },
            {
              "reference_v": -1.6220730896446816,
              "reference_w": -0.23625660781065197,
              "sequence": "trajectory",
              "t": 35.5,
              "v": -1.6220730900775908,
              "w": -0.23625660706911367
            },
            {
              "reference_v": -1.6183993422838674,
              "reference_w": -0.24208775072557367,
              "sequence": "trajectory",
              "t": 35.6,
              "v": -1.6183993427155545,
              "w": -0.2420877499924697
            },
            {
              "reference_v": -1.6147395425484905,
              "reference_w": -0.24785245301132383,
              "sequence": "trajectory",
              "t": 35.7,
              "v": -1.6147395429789282,
              "w": -0.2478524522865871
            },
            {
              "reference_v": -1.6110937242907337,
              "reference_w": -0.2535512498896888,
              "sequence": "trajectory",
              "t": 35.800000000000004,
              "v": -1.6110937247199095,
              "w": -0.2535512491732518
            },
            {
              "reference_v": -1.6074619217538535,
              "reference_w": -0.25918467343948753,
              "sequence": "trajectory",
              "t": 35.9,
              "v": -1.607461922181767,
              "w": -0.259184672731283
            },
            {
              "reference_v": -1.6038441695709766,
              "reference_w": -0.26475325261973603,
              "sequence": "trajectory",
              "t": 36.0,
              "v": -1.603844169997608,
              "w": -0.26475325191969734
            },
            {
              "reference_v": -1.60024050276367,
              "reference_w": -0.2702575132926547,
              "sequence": "trajectory",
              "t": 36.1,
              "v": -1.600240503189007,
              "w": -0.2702575126007155
            },
            {
              "reference_v": -1.5966509567404554,
              "reference_w": -0.27569797824651593,
              "sequence": "trajectory",
              "t": 36.2,
              "v": -1.5966509571644911,
              "w": -0.27569797756261016
            },
            {
              "reference_v": -1.5930755672951578,
              "reference_w": -0.2810751672183335,
              "sequence": "trajectory",
              "t": 36.300000000000004,
              "v": -1.5930755677178792,
              "w": -0.28107516654239567
            },
            {
              "reference_v": -1.5895143706050774,
              "reference_w": -0.2863895969163937,
              "sequence": "trajectory",
              "t": 36.4,
              "v": -1.589514371026471,
              "w": -0.28638959624835914
            },
            {
              "reference_v": -1.585967403229021,
              "reference_w": -0.29164178104262933,
              "sequence": "trajectory",
              "t": 36.5,
              "v": -1.585967403649078,
              "w": -0.2916417803824327
            },
            {
              "reference_v": -1.582434702105188,
              "reference_w": -0.29683223031482975,
              "sequence": "trajectory",
              "t": 36.6,
              "v": -1.5824347025238972,
              "w": -0.2968322296624066
            },
            {
              "reference_v": -1.57891630454887,
              "reference_w": -0.3019614524886967,
              "sequence": "trajectory",
              "t": 36.7,
              "v": -1.5789163049662174,
              "w": -0.3019614518439832
            },
            {
              "reference_v": -1.5754122482499793,
              "reference_w": -0.30702995237973907,
              "sequence": "trajectory",
              "t": 36.800000000000004,
              "v": -1.5754122486659576,
              "w": -0.3070299517426712
            },
            {
              "reference_v": -1.5719225712704372,
              "reference_w": -0.3120382318850048,
              "sequence": "trajectory",
              "t": 36.9,
              "v": -1.571922571685032,
              "w": -0.3120382312555199
            },
            {
              "reference_v": -1.5684473120413358,
              "reference_w": -0.3169867900046576,
              "sequence": "trajectory",
              "t": 37.0,
              "v": -1.5684473124545324,
              "w": -0.3169867893826926
            },
            {
              "reference_v": -1.5649865093599333,
              "reference_w": -0.3218761228633887,
              "sequence": "trajectory",
              "t": 37.1,
              "v": -1.5649865097717315,
              "w": -0.3218761222488803
            },
            {
              "reference_v": -1.5615402023865135,
              "reference_w": -0.32670672373166637,
              "sequence": "trajectory",
              "t": 37.2,
              "v": -1.5615402027968928,
              "w": -0.326706723124553
            },
            {
              "reference_v": -1.5581084306409443,
              "reference_w": -0.33147908304682977,
              "sequence": "trajectory",
              "t": 37.300000000000004,
              "v": -1.5581084310498898,
              "w": -0.3314790824470497
            },
            {
              "reference_v": -1.5546912339991068,
              "reference_w": -0.33619368843401515,
              "sequence": "trajectory",
              "t": 37.4,
              "v": -1.554691234406624,
              "w": -0.3361936878415064
            },
            {
              "reference_v": -1.5512886526891747,
              "reference_w": -0.34085102472691853,
              "sequence": "trajectory",
              "t": 37.5,
              "v": -1.5512886530952392,
              "w": -0.3408510241416202
            },
            {
              "reference_v": -1.5479007272875276,
              "reference_w": -0.3454515739884,
              "sequence": "trajectory",
              "t": 37.6,
              "v": -1.5479007276921266,
              "w": -0.3454515734102515
            },
            {
              "reference_v": -1.5445274987145787,
              "reference_w": -0.3499958155309203,
              "sequence": "trajectory",
              "t": 37.7,
              "v": -1.5445274991177138,
              "w": -0.3499958149598605
            },
            {
              "reference_v": -1.5411690082303835,
              "reference_w": -0.3544842259368102,
              "sequence": "trajectory",
              "t": 37.800000000000004,
              "v": -1.5411690086320342,
              "w": -0.3544842253727795
            },
            {
              "reference_v": -1.5378252974299125,
              "reference_w": -0.35891727907838156,
              "sequence": "trajectory",
              "t": 37.9,
              "v": -1.537825297830071,
              "w": -0.3589172785213202
            },
            {
              "reference_v": -1.5344964082382153,
              "reference_w": -0.3632954461378652,
              "sequence": "trajectory",
              "t": 38.0,
              "v": -1.5344964086368689,
              "w": -0.36329544558771365
            },
            {
              "reference_v": -1.5311823829052758,
              "reference_w": -0.3676191956271841,
              "sequence": "trajectory",
              "t": 38.1,
              "v": -1.531182383302408,
              "w": -0.3676191950838837
            },
            {
              "reference_v": -1.527883264000621,
              "reference_w": -0.3718889934075614,
              "sequence": "trajectory",
              "t": 38.2,
              "v": -1.5278832643962372,
              "w": -0.37188899287105226
            },
            {
              "reference_v": -1.5245990944077807,
              "reference_w": -0.3761053027089513,
              "sequence": "trajectory",
              "t": 38.300000000000004,
              "v": -1.5245990948018573,
              "w": -0.3761053021791759
            },
            {
              "reference_v": -1.521329917318323,
              "reference_w": -0.38026858414931247,
              "sequence": "trajectory",
              "t": 38.400000000000006,
              "v": -1.5213299177108515,
              "w": -0.38026858362621246
            },
            {
              "reference_v": -1.5180757762257826,
              "reference_w": -0.38437929575369906,
              "sequence": "trajectory",
              "t": 38.5,
              "v": -1.5180757766167539,
              "w": -0.38437929523721687
            },
            {
              "reference_v": -1.5148367149192585,
              "reference_w": -0.38843789297318687,
              "sequence": "trajectory",
              "t": 38.6,
              "v": -1.5148367153086546,
              "w": -0.3884378924632653
            },
            {
              "reference_v": -1.5116127774767052,
              "reference_w": -0.39244482870362574,
              "sequence": "trajectory",
              "t": 38.7,
              "v": -1.511612777864531,
              "w": -0.3924448282002066
            },
            {
              "reference_v": -1.50840400825807,
              "reference_w": -0.3964005533042123,
              "sequence": "trajectory",
              "t": 38.800000000000004,
              "v": -1.5084040086443027,
              "w": -0.39640055280723957
            },
            {
              "reference_v": -1.5052104518979694,
              "reference_w": -0.4003055146158985,
              "sequence": "trajectory",
              "t": 38.900000000000006,
              "v": -1.5052104522826022,
              "w": -0.40030551412531545
            },
            {
              "reference_v": -1.502032153298236,
              "reference_w": -0.40416015797961324,
              "sequence": "trajectory",
              "t": 39.0,
              "v": -1.502032153681256,
              "w": -0.4041601574953641
            },
            {
              "reference_v": -1.4988691576200788,
              "reference_w": -0.40796492625431374,
              "sequence": "trajectory",
              "t": 39.1,
              "v": -1.498869158001471,
              "w": -0.40796492577634275
            },
            {
              "reference_v": -1.4957215102759505,
              "reference_w": -0.4117202598348555,
              "sequence": "trajectory",
              "t": 39.2,
              "v": -1.4957215106557178,
              "w": -0.4117202593631062
            },
            {
              "reference_v": -1.4925892569211867,
              "reference_w": -0.4154265966696788,
              "sequence": "trajectory",
              "t": 39.300000000000004,
              "v": -1.4925892572993065,
              "w": -0.41542659620409667
            },
            {
              "reference_v": -1.4894724434451778,
              "reference_w": -0.41908437227832385,
              "sequence": "trajectory",
              "t": 39.400000000000006,
              "v": -1.4894724438216507,
              "w": -0.4190843718188533
            },
            {
              "reference_v": -1.4863711159624031,
              "reference_w": -0.42269401976875054,
              "sequence": "trajectory",
              "t": 39.5,
              "v": -1.4863711163372086,
              "w": -0.42269401931533784
            },
            {
              "reference_v": -1.4832853208029686,
              "reference_w": -0.4262559698544869,
              "sequence": "trajectory",
              "t": 39.6,
              "v": -1.4832853211761008,
              "w": -0.42625596940707716
            },
            {
              "reference_v": -1.4802151045029475,
              "reference_w": -0.42977065087158034,
              "sequence": "trajectory",
              "t": 39.7,
              "v": -1.480215104874394,
              "w": -0.42977065043011964
            },
            {
              "reference_v": -1.4771605137943022,
              "reference_w": -0.4332384887953704,
              "sequence": "trajectory",
              "t": 39.800000000000004,
              "v": -1.477160514164049,
              "w": -0.4332384883598053
            },
            {
              "reference_v": -1.4741215955944775,
              "reference_w": -0.4366599072570701,
              "sequence": "trajectory",
              "t": 39.900000000000006,
              "v": -1.4741215959625233,
              "w": -0.43665990682734646
            },
            {
              "reference_v": -1.4710983969957008,
              "reference_w": -0.44003532756015346,
              "sequence": "trajectory",
              "t": 40.0,
              "v": -1.4710983973620237,
              "w": -0.44003532713621935
            },
            {
              "reference_v": -1.4680909652537981,
              "reference_w": -0.44336516869656173,
              "sequence": "trajectory",
              "t": 40.1,
              "v": -1.4680909656184031,
              "w": -0.44336516827836286
            },
            {
              "reference_v": -1.4650993477768344,
              "reference_w": -0.4466498473627003,
              "sequence": "trajectory",
              "t": 40.2,
              "v": -1.4650993481396966,
              "w": -0.44664984695018517
            },
            {
              "reference_v": -1.4621235921131661,
              "reference_w": -0.44988977797525936,
              "sequence": "trajectory",
              "t": 40.300000000000004,
              "v": -1.462123592474289,
              "w": -0.44988977756837467
            },
            {
              "reference_v": -1.4591637459393465,
              "reference_w": -0.4530853726868196,
              "sequence": "trajectory",
              "t": 40.400000000000006,
              "v": -1.4591637462987093,
              "w": -0.45308537228551415
            },
            {
              "reference_v": -1.4562198570474454,
              "reference_w": -0.45623704140127525,
              "sequence": "trajectory",
              "t": 40.5,
              "v": -1.4562198574050453,
              "w": -0.456237041005497
            },
            {
              "reference_v": -1.4532919733321559,
              "reference_w": -0.4593451917890446,
              "sequence": "trajectory",
              "t": 40.6,
              "v": -1.4532919736879757,
              "w": -0.4593451913987425
            },
            {
              "reference_v": -1.4503801427773735,
              "reference_w": -0.46241022930208736,
              "sequence": "trajectory",
              "t": 40.7,
              "v": -1.4503801431314096,
              "w": -0.4624102289172098
            },
            {
              "reference_v": -1.447484413442496,
              "reference_w": -0.46543255718871096,
              "sequence": "trajectory",
              "t": 40.800000000000004,
              "v": -1.4474844137947325,
              "w": -0.4654325568092075
            },
            {
              "reference_v": -1.4446048334482178,
              "reference_w": -0.46841257650817797,
              "sequence": "trajectory",
              "t": 40.900000000000006,
              "v": -1.44460483379865,
              "w": -0.46841257613399756
            },
            {
              "reference_v": -1.4417414509620134,
              "reference_w": -0.47135068614509884,
              "sequence": "trajectory",
              "t": 41.0,
              "v": -1.4417414513106266,
              "w": -0.4713506857761918
            },
            {
              "reference_v": -1.4388943141831254,
              "reference_w": -0.4742472828236227,
              "sequence": "trajectory",
              "t": 41.1,
              "v": -1.4388943145299133,
              "w": -0.47424728245993847
            },
            {
              "reference_v": -1.436063471327209,
              "reference_w": -0.47710276112140837,
              "sequence": "trajectory",
              "t": 41.2,
              "v": -1.4360634716721592,
              "w": -0.4771027607628974
            },
            {
              "reference_v": -1.4332489706104963,
              "reference_w": -0.47991751348338907,
              "sequence": "trajectory",
              "t": 41.300000000000004,
              "v": -1.4332489709536018,
              "w": -0.4799175131300017
            },
            {
              "reference_v": -1.430450860233585,
              "reference_w": -0.4826919302353164,
              "sequence": "trajectory",
              "t": 41.400000000000006,
              "v": -1.4304508605748334,
              "w": -0.4826919298870035
            },
            {
              "reference_v": -1.4276691883647539,
              "reference_w": -0.4854263995970905,
              "sequence": "trajectory",
              "t": 41.5,
              "v": -1.4276691887041386,
              "w": -0.48542639925380293
            },
            {
              "reference_v": -1.4249040031228875,
              "reference_w": -0.48812130769586737,
              "sequence": "trajectory",
              "t": 41.6,
              "v": -1.4249040034603957,
              "w": -0.48812130735755666
            },
            {
              "reference_v": -1.4221553525599175,
              "reference_w": -0.49077703857894756,
              "sequence": "trajectory",
              "t": 41.7,
              "v": -1.422155352895544,
              "w": -0.4907770382455649
            },
            {
              "reference_v": -1.419423284642877,
              "reference_w": -0.4933939742264371,
              "sequence": "trajectory",
              "t": 41.800000000000004,
              "v": -1.419423284976607,
              "w": -0.4933939738979348
            },
            {
              "reference_v": -1.416707847235443,
              "reference_w": -0.4959724945636884,
              "sequence": "trajectory",
              "t": 41.900000000000006,
              "v": -1.4167078475672732,
              "w": -0.49597249424001805
            },
            {
              "reference_v": -1.4140090880791145,
              "reference_w": -0.49851297747350526,
              "sequence": "trajectory",
              "t": 42.0,
              "v": -1.4140090884090282,
              "w": -0.49851297715461984
            },
            {
              "reference_v": -1.4113270547738404,
              "reference_w": -0.5010157988081273,
              "sequence": "trajectory",
              "t": 42.1,
              "v": -1.4113270551018358,
              "w": -0.5010157984939787
            },
            {
              "reference_v": -1.4086617947583078,
              "reference_w": -0.5034813324009711,
              "sequence": "trajectory",
              "t": 42.2,
              "v": -1.4086617950843667,
              "w": -0.5034813320915129
            },
            {
              "reference_v": -1.4060133552896483,
              "reference_w": -0.505909950078149,
              "sequence": "trajectory",
              "t": 42.300000000000004,
              "v": -1.4060133556137713,
              "w": -0.5059099497733334
            },
            {
              "reference_v": -1.4033817834228295,
              "reference_w": -0.5083020216697378,
              "sequence": "trajectory",
              "t": 42.400000000000006,
              "v": -1.403381783744995,
              "w": -0.5083020213695194
            },
            {
              "reference_v": -1.40076712598942,
              "reference_w": -0.5106579150208249,
              "sequence": "trajectory",
              "t": 42.5,
              "v": -1.4007671263096335,
              "w": -0.510657914725156
            },
            {
              "reference_v": -1.3981694295760927,
              "reference_w": -0.5129779960022945,
              "sequence": "trajectory",
              "t": 42.6,
              "v": -1.3981694298943301,
              "w": -0.5129779957111303
            },
            {
              "reference_v": -1.3955887405024412,
              "reference_w": -0.5152626285213919,
              "sequence": "trajectory",
              "t": 42.7,
              "v": -1.395588740818709,
              "w": -0.5152626282346849
            },
            {
              "reference_v": -1.3930251047985684,
              "reference_w": -0.5175121745320207,
              "sequence": "trajectory",
              "t": 42.800000000000004,
              "v": -1.3930251051128486,
              "w": -0.5175121742497262
            },
            {
              "reference_v": -1.3904785681820018,
              "reference_w": -0.5197269940448132,
              "sequence": "trajectory",
              "t": 42.900000000000006,
              "v": -1.390478568494291,
              "w": -0.5197269937668851
            },
            {
              "reference_v": -1.3879491760343037,
              "reference_w": -0.5219074451369358,
              "sequence": "trajectory",
              "t": 43.0,
              "v": -1.387949176344593,
              "w": -0.5219074448633294
            },
            {
              "reference_v": -1.3854369733771372,
              "reference_w": -0.5240538839616523,
              "sequence": "trajectory",
              "t": 43.1,
              "v": -1.385436973685413,
              "w": -0.5240538836923231
            },
            {
              "reference_v": -1.3829420048478815,
              "reference_w": -0.526166664757631,
              "sequence": "trajectory",
              "t": 43.2,
              "v": -1.3829420051541415,
              "w": -0.5261666644925335
            },
            {
              "reference_v": -1.3804643146748488,
              "reference_w": -0.5282461398579913,
              "sequence": "trajectory",
              "t": 43.300000000000004,
              "v": -1.3804643149790716,
              "w": -0.5282461395970824
            },
            {
              "reference_v": -1.3780039466519214,
              "reference_w": -0.530292659699106,
              "sequence": "trajectory",
              "t": 43.400000000000006,
              "v": -1.3780039469541148,
              "w": -0.5302926594423399
            },
            {
              "reference_v": -1.3755609441129226,
              "reference_w": -0.5323065728291237,
              "sequence": "trajectory",
              "t": 43.5,
              "v": -1.3755609444130652,
              "w": -0.5323065725764581
            },
            {
              "reference_v": -1.373135349905316,
              "reference_w": -0.5342882259162541,
              "sequence": "trajectory",
              "t": 43.6,
              "v": -1.373135350203412,
              "w": -0.5342882256676437
            },
            {
              "reference_v": -1.3707272063636713,
              "reference_w": -0.5362379637567658,
              "sequence": "trajectory",
              "t": 43.7,
              "v": -1.3707272066597096,
              "w": -0.5362379635121673
            },
            {
              "reference_v": -1.3683365552825364,
              "reference_w": -0.538156129282737,
              "sequence": "trajectory",
              "t": 43.800000000000004,
              "v": -1.3683365555765041,
              "w": -0.538156129042108
            },
            {
              "reference_v": -1.36596343788893,
              "reference_w": -0.5400430635695325,
              "sequence": "trajectory",
              "t": 43.900000000000006,
              "v": -1.3659634381808254,
              "w": -0.5400430633328291
            },
            {
              "reference_v": -1.3636078948144477,
              "reference_w": -0.5418991058430062,
              "sequence": "trajectory",
              "t": 44.0,
              "v": -1.363607895104249,
              "w": -0.5418991056101873
            },
            {
              "reference_v": -1.3612699660668148,
              "reference_w": -0.5437245934864492,
              "sequence": "trajectory",
              "t": 44.1,
              "v": -1.3612699663545336,
              "w": -0.54372459325747
            },
            {
              "reference_v": -1.3589496910012204,
              "reference_w": -0.5455198620472419,
              "sequence": "trajectory",
              "t": 44.2,
              "v": -1.3589496912868422,
              "w": -0.5455198618220611
            },
            {
              "reference_v": -1.3566471082910394,
              "reference_w": -0.5472852452432568,
              "sequence": "trajectory",
              "t": 44.300000000000004,
              "v": -1.3566471085745546,
              "w": -0.5472852450218325
            },
            {
              "reference_v": -1.3543622558982715,
              "reference_w": -0.5490210749689716,
              "sequence": "trajectory",
              "t": 44.400000000000006,
              "v": -1.3543622561796775,
              "w": -0.5490210747512613
            },
            {
              "reference_v": -1.3520951710435902,
              "reference_w": -0.5507276813013059,
              "sequence": "trajectory",
              "t": 44.5,
              "v": -1.3520951713228653,
              "w": -0.5507276810872699
            },
            {
              "reference_v": -1.3498458901758998,
              "reference_w": -0.552405392505194,
              "sequence": "trajectory",
              "t": 44.6,
              "v": -1.3498458904530573,
              "w": -0.5524053922947885
            },
            {
              "reference_v": -1.3476144489417166,
              "reference_w": -0.5540545350388537,
              "sequence": "trajectory",
              "t": 44.7,
              "v": -1.3476144492167441,
              "w": -0.554054534832038
            },
            {
              "reference_v": -1.3454008821539936,
              "reference_w": -0.5556754335587996,
              "sequence": "trajectory",
              "t": 44.800000000000004,
              "v": -1.3454008824268757,
              "w": -0.5556754333555337
            },
            {
              "reference_v": -1.34320522376068,
              "reference_w": -0.5572684109245645,
              "sequence": "trajectory",
              "t": 44.900000000000006,
              "v": -1.3432052240314198,
              "w": -0.5572684107248067
            },
            {
              "reference_v": -1.3410275068130035,
              "reference_w": -0.5588337882031322,
              "sequence": "trajectory",
              "t": 45.0,
              "v": -1.341027507081586,
              "w": -0.5588337880068434
            },
            {
              "reference_v": -1.3388677634333008,
              "reference_w": -0.5603718846731037,
              "sequence": "trajectory",
              "t": 45.1,
              "v": -1.338867763699729,
              "w": -0.5603718844802421
            },
            {
              "reference_v": -1.3367260247826782,
              "reference_w": -0.5618830178285606,
              "sequence": "trajectory",
              "t": 45.2,
              "v": -1.3367260250469462,
              "w": -0.5618830176390863
            },
            {
              "reference_v": -1.3346023210282987,
              "reference_w": -0.5633675033826576,
              "sequence": "trajectory",
              "t": 45.300000000000004,
              "v": -1.334602321290383,
              "w": -0.563367503196533
            },
            {
              "reference_v": -1.332496681310346,
              "reference_w": -0.5648256552709338,
              "sequence": "trajectory",
              "t": 45.400000000000006,
              "v": -1.332496681570264,
              "w": -0.5648256550881162
            },
            {
              "reference_v": -1.3304091337089254,
              "reference_w": -0.5662577856543161,
              "sequence": "trajectory",
              "t": 45.5,
              "v": -1.3304091339666664,
              "w": -0.566257785474767
            },
            {
              "reference_v": -1.3283397052105128,
              "reference_w": -0.5676642049218631,
              "sequence": "trajectory",
              "t": 45.6,
              "v": -1.328339705466054,
              "w": -0.5676642047455457
            },
            {
              "reference_v": -1.326288421674232,
              "reference_w": -0.5690452216932188,
              "sequence": "trajectory",
              "t": 45.7,
              "v": -1.3262884219275899,
              "w": -0.5690452215200914
            },
            {
              "reference_v": -1.3242553077980843,
              "reference_w": -0.5704011428207604,
              "sequence": "trajectory",
              "t": 45.800000000000004,
              "v": -1.3242553080492485,
              "w": -0.5704011426507848
            },
            {
              "reference_v": -1.3222403870847945,
              "reference_w": -0.5717322733914877,
              "sequence": "trajectory",
              "t": 45.900000000000006,
              "v": -1.3222403873337483,
              "w": -0.5717322732246272
            },
            {
              "reference_v": -1.3202436818075698,
              "reference_w": -0.5730389167286203,
              "sequence": "trajectory",
              "t": 46.0,
              "v": -1.320243682054323,
              "w": -0.5730389165648346
            },
            {
              "reference_v": -1.3182652129758161,
              "reference_w": -0.5743213743928971,
              "sequence": "trajectory",
              "t": 46.1,
              "v": -1.3182652132203614,
              "w": -0.5743213742321486
            },
            {
              "reference_v": -1.3163050003006052,
              "reference_w": -0.5755799461836114,
              "sequence": "trajectory",
              "t": 46.2,
              "v": -1.3163050005429284,
              "w": -0.5755799460258636
            },
            {
              "reference_v": -1.3143630621600941,
              "reference_w": -0.5768149301393598,
              "sequence": "trajectory",
              "t": 46.300000000000004,
              "v": -1.3143630624002038,
              "w": -0.5768149299845734
            },
            {
              "reference_v": -1.3124394155649626,
              "reference_w": -0.5780266225384982,
              "sequence": "trajectory",
              "t": 46.400000000000006,
              "v": -1.3124394158028527,
              "w": -0.5780266223866362
            },
            {
              "reference_v": -1.3105340761237076,
              "reference_w": -0.5792153178993334,
              "sequence": "trajectory",
              "t": 46.5,
              "v": -1.3105340763593623,
              "w": -0.5792153177503606
            },
            {
              "reference_v": -1.3086470580079348,
              "reference_w": -0.5803813089800367,
              "sequence": "trajectory",
              "t": 46.6,
              "v": -1.3086470582413665,
              "w": -0.5803813088339138
            },
            {
              "reference_v": -1.3067783739177863,
              "reference_w": -0.581524886778264,
              "sequence": "trajectory",
              "t": 46.7,
              "v": -1.3067783741489905,
              "w": -0.5815248866349543
            },
            {
              "reference_v": -1.3049280350472872,
              "reference_w": -0.5826463405305202,
              "sequence": "trajectory",
              "t": 46.800000000000004,
              "v": -1.3049280352762402,
              "w": -0.5826463403899905
            },
            {
              "reference_v": -1.3030960510497447,
              "reference_w": -0.5837459577112575,
              "sequence": "trajectory",
              "t": 46.900000000000006,
              "v": -1.3030960512764702,
              "w": -0.5837459575734677
            },
            {
              "reference_v": -1.3012824300034658,
              "reference_w": -0.5848240240316709,
              "sequence": "trajectory",
              "t": 47.0,
              "v": -1.3012824302279569,
              "w": -0.5848240238965856
            },
            {
              "reference_v": -1.2994871783773823,
              "reference_w": -0.5858808234382628,
              "sequence": "trajectory",
              "t": 47.1,
              "v": -1.2994871785996114,
              "w": -0.5858808233058501
            },
            {
              "reference_v": -1.297710300996866,
              "reference_w": -0.5869166381111416,
              "sequence": "trajectory",
              "t": 47.2,
              "v": -1.2977103012168631,
              "w": -0.5869166379813611
            },
            {
              "reference_v": -1.2959518010099922,
              "reference_w": -0.5879317484620222,
              "sequence": "trajectory",
              "t": 47.300000000000004,
              "v": -1.2959518012277478,
              "w": -0.5879317483348397
            },
            {
              "reference_v": -1.2942116798537346,
              "reference_w": -0.5889264331320165,
              "sequence": "trajectory",
              "t": 47.400000000000006,
              "v": -1.2942116800692316,
              "w": -0.5889264330073993
            },
            {
              "reference_v": -1.2924899372205585,
              "reference_w": -0.5899009689891519,
              "sequence": "trajectory",
              "t": 47.5,
              "v": -1.2924899374338108,
              "w": -0.5899009688670628
            },
            {
              "reference_v": -1.290786571025414,
              "reference_w": -0.5908556311256253,
              "sequence": "trajectory",
              "t": 47.6,
              "v": -1.2907865712364175,
              "w": -0.5908556310060299
            },
            {
              "reference_v": -1.2891015773729118,
              "reference_w": -0.591790692854838,
              "sequence": "trajectory",
              "t": 47.7,
              "v": -1.2891015775816685,
              "w": -0.5917906927377014
            },
            {
              "reference_v": -1.2874349505250138,
              "reference_w": -0.592706425708168,
              "sequence": "trajectory",
              "t": 47.800000000000004,
              "v": -1.2874349507314988,
              "w": -0.5927064255934602
            },
            {
              "reference_v": -1.285786682868962,
              "reference_w": -0.593603099431537,
              "sequence": "trajectory",
              "t": 47.900000000000006,
              "v": -1.2857866830732096,
              "w": -0.5936030993192183
            },
            {
              "reference_v": -1.2841567648859737,
              "reference_w": -0.5944809819816935,
              "sequence": "trajectory",
              "t": 48.0,
              "v": -1.2841567650879755,
              "w": -0.5944809818717314
            },
            {
              "reference_v": -1.2825451851201082,
              "reference_w": -0.5953403395223256,
              "sequence": "trajectory",
              "t": 48.1,
              "v": -1.2825451853198462,
              "w": -0.5953403394146897
            },
            {
              "reference_v": -1.280951930147793,
              "reference_w": -0.5961814364199319,
              "sequence": "trajectory",
              "t": 48.2,
              "v": -1.2809519303452828,
              "w": -0.5961814363145862
            },
            {
              "reference_v": -1.2793769845480265,
              "reference_w": -0.5970045352394613,
              "sequence": "trajectory",
              "t": 48.300000000000004,
              "v": -1.2793769847432688,
              "w": -0.5970045351363729
            },
            {
              "reference_v": -1.2778203308730318,
              "reference_w": -0.5978098967397718,
              "sequence": "trajectory",
              "t": 48.400000000000006,
              "v": -1.2778203310660337,
              "w": -0.5978098966389066
            },
            {
              "reference_v": -1.2762819496197042,
              "reference_w": -0.5985977798688638,
              "sequence": "trajectory",
              "t": 48.5,
              "v": -1.2762819498104347,
              "w": -0.5985977797701953
            },
            {
              "reference_v": -1.2747618192015324,
              "reference_w": -0.5993684417589588,
              "sequence": "trajectory",
              "t": 48.6,
              "v": -1.274761819390031,
              "w": -0.5993684416624476
            },
            {
              "reference_v": -1.2732599159216418,
              "reference_w": -0.600122137721318,
              "sequence": "trajectory",
              "t": 48.7,
              "v": -1.2732599161078975,
              "w": -0.6001221376269342
            },
            {
              "reference_v": -1.2717762139461943,
              "reference_w": -0.6008591212409591,
              "sequence": "trajectory",
              "t": 48.800000000000004,
              "v": -1.2717762141302162,
              "w": -0.6008591211486696
            },
            {
              "reference_v": -1.2703106852789323,
              "reference_w": -0.6015796439711389,
              "sequence": "trajectory",
              "t": 48.900000000000006,
              "v": -1.2703106854606874,
              "w": -0.6015796438809189
            },
            {
              "reference_v": -1.2688632997362654,
              "reference_w": -0.6022839557277307,
              "sequence": "trajectory",
              "t": 49.0,
              "v": -1.268863299915802,
              "w": -0.60228395563954
            },
            {
              "reference_v": -1.2674340249237146,
              "reference_w": -0.6029723044833575,
              "sequence": "trajectory",
              "t": 49.1,
              "v": -1.2674340251010197,
              "w": -0.6029723043971676
            },
            {
              "reference_v": -1.2660228262128042,
              "reference_w": -0.6036449363614707,
              "sequence": "trajectory",
              "t": 49.2,
              "v": -1.266022826387889,
              "w": -0.6036449362772494
            },
            {
              "reference_v": -1.264629666719327,
              "reference_w": -0.6043020956302146,
              "sequence": "trajectory",
              "t": 49.300000000000004,
              "v": -1.264629666892157,
              "w": -0.6043020955479391
            },
            {
              "reference_v": -1.2632545072822803,
              "reference_w": -0.6049440246962315,
              "sequence": "trajectory",
              "t": 49.400000000000006,
              "v": -1.263254507452906,
              "w": -0.6049440246158615
            },
            {
              "reference_v": -1.2618973064443488,
              "reference_w": -0.6055709640982433,
              "sequence": "trajectory",
              "t": 49.5,
              "v": -1.2618973066127581,
              "w": -0.605570964019752
            },
            {
              "reference_v": -1.260558020432985,
              "reference_w": -0.6061831525006302,
              "sequence": "trajectory",
              "t": 49.6,
              "v": -1.260558020599193,
              "w": -0.6061831524239851
            },
            {
              "reference_v": -1.2592366031430375,
              "reference_w": -0.6067808266868203,
              "sequence": "trajectory",
              "t": 49.7,
              "v": -1.2592366033070146,
              "w": -0.6067808266119993
            },
            {
              "reference_v": -1.2579330061202314,
              "reference_w": -0.6073642215526606,
              "sequence": "trajectory",
              "t": 49.800000000000004,
              "v": -1.257933006282008,
              "w": -0.6073642214796285
            },
            {
              "reference_v": -1.2566471785462388,
              "reference_w": -0.6079335700996257,
              "sequence": "trajectory",
              "t": 49.900000000000006,
              "v": -1.2566471787058282,
              "w": -0.6079335700283517
            },
            {
              "reference_v": -1.2553790672247496,
              "reference_w": -0.6084891034280123,
              "sequence": "trajectory",
              "t": 50.0,
              "v": -1.2553790673821559,
              "w": -0.6084891033584676
            },
            {
              "reference_v": -1.2541286165689405,
              "reference_w": -0.6090310507300535,
              "sequence": "trajectory",
              "t": 50.1,
              "v": -1.2541286167241612,
              "w": -0.6090310506622112
            },
            {
              "reference_v": -1.2528957685903024,
              "reference_w": -0.6095596392829775,
              "sequence": "trajectory",
              "t": 50.2,
              "v": -1.252895768743312,
              "w": -0.6095596392168168
            },
            {
              "reference_v": -1.2516804628886973,
              "reference_w": -0.6100750944420644,
              "sequence": "trajectory",
              "t": 50.300000000000004,
              "v": -1.251680463039562,
              "w": -0.6100750943775427
            },
            {
              "reference_v": -1.250482636644253,
              "reference_w": -0.6105776396335726,
              "sequence": "trajectory",
              "t": 50.400000000000006,
              "v": -1.250482636792955,
              "w": -0.6105776395706678
            },
            {
              "reference_v": -1.2493022246101193,
              "reference_w": -0.6110674963477903,
              "sequence": "trajectory",
              "t": 50.5,
              "v": -1.249302224756679,
              "w": -0.6110674962864713
            },
            {
              "reference_v": -1.2481391591072095,
              "reference_w": -0.6115448841319607,
              "sequence": "trajectory",
              "t": 50.6,
              "v": -1.2481391592516038,
              "w": -0.6115448840722078
            },
            {
              "reference_v": -1.2469933700201037,
              "reference_w": -0.6120100205833026,
              "sequence": "trajectory",
              "t": 50.7,
              "v": -1.2469933701623355,
              "w": -0.6120100205250899
            },
            {
              "reference_v": -1.2458647847946862,
              "reference_w": -0.6124631213420028,
              "sequence": "trajectory",
              "t": 50.800000000000004,
              "v": -1.245864784934813,
              "w": -0.6124631212852905
            },
            {
              "reference_v": -1.2447533284374788,
              "reference_w": -0.6129044000842075,
              "sequence": "trajectory",
              "t": 50.900000000000006,
              "v": -1.2447533285754844,
              "w": -0.6129044000289753
            },
            {
              "reference_v": -1.2436589235161732,
              "reference_w": -0.613334068515165,
              "sequence": "trajectory",
              "t": 51.0,
              "v": -1.2436589236520805,
              "w": -0.613334068461382
            },
            {
              "reference_v": -1.2425814901622367,
              "reference_w": -0.613752336362305,
              "sequence": "trajectory",
              "t": 51.1,
              "v": -1.2425814902960217,
              "w": -0.6137523363099548
            },
            {
              "reference_v": -1.2415209460748122,
              "reference_w": -0.6141594113684884,
              "sequence": "trajectory",
              "t": 51.2,
              "v": -1.2415209462064751,
              "w": -0.6141594113175478
            },
            {
              "reference_v": -1.2404772065264782,
              "reference_w": -0.6145554992852867,
              "sequence": "trajectory",
              "t": 51.300000000000004,
              "v": -1.2404772066560883,
              "w": -0.6145554992357126
            },
            {
              "reference_v": -1.2394501843708812,
              "reference_w": -0.6149408038663047,
              "sequence": "trajectory",
              "t": 51.400000000000006,
              "v": -1.2394501844984187,
              "w": -0.61494080381808
            },
            {
              "reference_v": -1.2384397900515909,
              "reference_w": -0.6153155268607555,
              "sequence": "trajectory",
              "t": 51.5,
              "v": -1.2384397901770796,
              "w": -0.6153155268138506
            },
            {
              "reference_v": -1.2374459316131814,
              "reference_w": -0.6156798680070108,
              "sequence": "trajectory",
              "t": 51.6,
              "v": -1.237445931736617,
              "w": -0.6156798679614057
            },
            {
              "reference_v": -1.2364685147137804,
              "reference_w": -0.6160340250263704,
              "sequence": "trajectory",
              "t": 51.7,
              "v": -1.2364685148351342,
              "w": -0.6160340249820541
            },
            {
              "reference_v": -1.2355074426393273,
              "reference_w": -0.6163781936169993,
              "sequence": "trajectory",
              "t": 51.800000000000004,
              "v": -1.2355074427586752,
              "w": -0.6163781935739255
            },
            {
              "reference_v": -1.2345626163200394,
              "reference_w": -0.6167125674478768,
              "sequence": "trajectory",
              "t": 51.900000000000006,
              "v": -1.2345626164373806,
              "w": -0.6167125674060252
            },
            {
              "reference_v": -1.2336339343480787,
              "reference_w": -0.6170373381531135,
              "sequence": "trajectory",
              "t": 52.0,
              "v": -1.2336339344634193,
              "w": -0.6170373381124621
            },
            {
              "reference_v": -1.2327212929973386,
              "reference_w": -0.6173526953263448,
              "sequence": "trajectory",
              "t": 52.1,
              "v": -1.2327212931107052,
              "w": -0.6173526952868639
            },
            {
              "reference_v": -1.2318245862450325,
              "reference_w": -0.6176588265153129,
              "sequence": "trajectory",
              "t": 52.2,
              "v": -1.231824586356405,
              "w": -0.6176588264769928
            },
            {
              "reference_v": -1.2309437057948622,
              "reference_w": -0.6179559172167453,
              "sequence": "trajectory",
              "t": 52.300000000000004,
              "v": -1.2309437059042296,
              "w": -0.6179559171795729
            },
            {
              "reference_v": -1.23007854110207,
              "reference_w": -0.6182441508714226,
              "sequence": "trajectory",
              "t": 52.400000000000006,
              "v": -1.2300785412095185,
              "w": -0.6182441508353448
            },
            {
              "reference_v": -1.2292289794005886,
              "reference_w": -0.6185237088593536,
              "sequence": "trajectory",
              "t": 52.5,
              "v": -1.229228979506105,
              "w": -0.6185237088243585
            },
            {
              "reference_v": -1.2283949057313657,
              "reference_w": -0.618794770495451,
              "sequence": "trajectory",
              "t": 52.6,
              "v": -1.2283949058349612,
              "w": -0.6187947704615171
            },
            {
              "reference_v": -1.2275762029729045,
              "reference_w": -0.6190575130252887,
              "sequence": "trajectory",
              "t": 52.7,
              "v": -1.2275762030746087,
              "w": -0.6190575129923853
            },
            {
              "reference_v": -1.2267727518734837,
              "reference_w": -0.6193121116211562,
              "sequence": "trajectory",
              "t": 52.800000000000004,
              "v": -1.2267727519732896,
              "w": -0.6193121115892738
            },
            {
              "reference_v": -1.2259844310849926,
              "reference_w": -0.619558739378474,
              "sequence": "trajectory",
              "t": 52.900000000000006,
              "v": -1.2259844311828783,
              "w": -0.6195587393476117
            },
            {
              "reference_v": -1.2252111171984976,
              "reference_w": -0.6197975673125081,
              "sequence": "trajectory",
              "t": 53.0,
              "v": -1.22521111729452,
              "w": -0.6197975672826201
            },
            {
              "reference_v": -1.224452684781776,
              "reference_w": -0.6200287643552473,
              "sequence": "trajectory",
              "t": 53.1,
              "v": -1.2244526848759756,
              "w": -0.620028764326298
            },
            {
              "reference_v": -1.223709006418284,
              "reference_w": -0.620252497352747,
              "sequence": "trajectory",
              "t": 53.2,
              "v": -1.2237090065106508,
              "w": -0.6202524973247306
            },
            {
              "reference_v": -1.2229799527477294,
              "reference_w": -0.6204689310628456,
              "sequence": "trajectory",
              "t": 53.300000000000004,
              "v": -1.2229799528382856,
              "w": -0.6204689310357351
            },
            {
              "reference_v": -1.2222653925085039,
              "reference_w": -0.6206782281530826,
              "sequence": "trajectory",
              "t": 53.400000000000006,
              "v": -1.2222653925972746,
              "w": -0.6206782281268497
            },
            {
              "reference_v": -1.2215651925816078,
              "reference_w": -0.6208805491990347,
              "sequence": "trajectory",
              "t": 53.5,
              "v": -1.22156519266859,
              "w": -0.6208805491736819
            },
            {
              "reference_v": -1.2208792180360888,
              "reference_w": -0.6210760526830884,
              "sequence": "trajectory",
              "t": 53.6,
              "v": -1.2208792181212744,
              "w": -0.621076052658622
            },
            {
              "reference_v": -1.2202073321760387,
              "reference_w": -0.6212648949935644,
              "sequence": "trajectory",
              "t": 53.7,
              "v": -1.2202073322594673,
              "w": -0.6212648949699345
            },
            {
              "reference_v": -1.219549396589212,
              "reference_w": -0.6214472304240807,
              "sequence": "trajectory",
              "t": 53.800000000000004,
              "v": -1.2195493966709285,
              "w": -0.621447230401237
            },
            {
              "reference_v": -1.2189052711970176,
              "reference_w": -0.6216232111734251,
              "sequence": "trajectory",
              "t": 53.900000000000006,
              "v": -1.2189052712770168,
              "w": -0.6216232111513735
            },
            {
              "reference_v": -1.2182748143057813,
              "reference_w": -0.6217929873459727,
              "sequence": "trajectory",
              "t": 54.0,
              "v": -1.218274814384083,
              "w": -0.6217929873246943
            },
            {
              "reference_v": -1.2176578826596087,
              "reference_w": -0.6219567069522933,
              "sequence": "trajectory",
              "t": 54.1,
              "v": -1.2176578827362303,
              "w": -0.621956706931749
            },
            {
              "reference_v": -1.2170543314944315,
              "reference_w": -0.6221145159102259,
              "sequence": "trajectory",
              "t": 54.2,
              "v": -1.2170543315693971,
              "w": -0.6221145158903999
            },
            {
              "reference_v": -1.2164640145933703,
              "reference_w": -0.6222665580464483,
              "sequence": "trajectory",
              "t": 54.300000000000004,
              "v": -1.2164640146667085,
              "w": -0.6222665580273673
            },
            {
              "reference_v": -1.215886784343321,
              "reference_w": -0.6224129750985268,
              "sequence": "trajectory",
              "t": 54.400000000000006,
              "v": -1.21588678441505,
              "w": -0.6224129750802083
            },
            {
              "reference_v": -1.2153224917926901,
              "reference_w": -0.6225539067173584,
              "sequence": "trajectory",
              "t": 54.5,
              "v": -1.2153224918628036,
              "w": -0.6225539066997414
            },
            {
              "reference_v": -1.2147709867101986,
              "reference_w": -0.6226894904699217,
              "sequence": "trajectory",
              "t": 54.6,
              "v": -1.2147709867786958,
              "w": -0.6226894904529183
            },
            {
              "reference_v": -1.2142321176447854,
              "reference_w": -0.6228198618425125,
              "sequence": "trajectory",
              "t": 54.7,
              "v": -1.2142321177116948,
              "w": -0.6228198618261526
            },
            {
              "reference_v": -1.2137057319865407,
              "reference_w": -0.6229451542448277,
              "sequence": "trajectory",
              "t": 54.800000000000004,
              "v": -1.2137057320519007,
              "w": -0.6229451542291076
            },
            {
              "reference_v": -1.2131916760285546,
              "reference_w": -0.6230654990140712,
              "sequence": "trajectory",
              "t": 54.900000000000006,
              "v": -1.2131916760923647,
              "w": -0.6230654989989507
            },
            {
              "reference_v": -1.2126897950295377,
              "reference_w": -0.6231810254196528,
              "sequence": "trajectory",
              "t": 55.0,
              "v": -1.2126897950917754,
              "w": -0.6231810254050755
            },
            {
              "reference_v": -1.2121999332772289,
              "reference_w": -0.6232918606683373,
              "sequence": "trajectory",
              "t": 55.1,
              "v": -1.2121999333379474,
              "w": -0.6232918606542982
            },
            {
              "reference_v": -1.2117219341527,
              "reference_w": -0.6233981299099661,
              "sequence": "trajectory",
              "t": 55.2,
              "v": -1.2117219342120455,
              "w": -0.6233981298965295
            },
            {
              "reference_v": -1.2112556401953734,
              "reference_w": -0.6234999562436881,
              "sequence": "trajectory",
              "t": 55.300000000000004,
              "v": -1.2112556402534786,
              "w": -0.6234999562309252
            },
            {
              "reference_v": -1.2108008931685719,
              "reference_w": -0.6235974607246311,
              "sequence": "trajectory",
              "t": 55.400000000000006,
              "v": -1.2108008932253924,
              "w": -0.623597460712518
            },
            {
              "reference_v": -1.210357534125414,
              "reference_w": -0.6236907623709503,
              "sequence": "trajectory",
              "t": 55.5,
              "v": -1.210357534180694,
              "w": -0.6236907623593303
            },
            {
              "reference_v": -1.2099254034748734,
              "reference_w": -0.6237799781711869,
              "sequence": "trajectory",
              "t": 55.6,
              "v": -1.2099254035285363,
              "w": -0.6237799781599717
            },
            {
              "reference_v": -1.2095043410489108,
              "reference_w": -0.6238652230924391,
              "sequence": "trajectory",
              "t": 55.7,
              "v": -1.20950434110119,
              "w": -0.6238652230817183
            },
            {
              "reference_v": -1.2090941861703097,
              "reference_w": -0.6239466100893137,
              "sequence": "trajectory",
              "t": 55.800000000000004,
              "v": -1.2090941862212363,
              "w": -0.6239466100790757
            },
            {
              "reference_v": -1.2086947777194257,
              "reference_w": -0.6240242501126078,
              "sequence": "trajectory",
              "t": 55.900000000000006,
              "v": -1.2086947777689996,
              "w": -0.6240242501028239
            },
            {
              "reference_v": -1.2083059542019259,
              "reference_w": -0.6240982521188968,
              "sequence": "trajectory",
              "t": 56.0,
              "v": -1.2083059542501562,
              "w": -0.6240982521095437
            },
            {
              "reference_v": -1.2079275538164853,
              "reference_w": -0.6241687230805375,
              "sequence": "trajectory",
              "t": 56.1,
              "v": -1.2079275538634409,
              "w": -0.6241687230716212
            },
            {
              "reference_v": -1.2075594145226016,
              "reference_w": -0.6242357679961846,
              "sequence": "trajectory",
              "t": 56.2,
              "v": -1.2075594145683783,
              "w": -0.6242357679877285
            },
            {
              "reference_v": -1.2072013741083523,
              "reference_w": -0.6242994899017766,
              "sequence": "trajectory",
              "t": 56.300000000000004,
              "v": -1.2072013741529704,
              "w": -0.6242994898937783
            },
            {
              "reference_v": -1.206853270257917,
              "reference_w": -0.6243599898819457,
              "sequence": "trajectory",
              "t": 56.400000000000006,
              "v": -1.2068532703012618,
              "w": -0.6243599898743466
            },
            {
              "reference_v": -1.2065149406186915,
              "reference_w": -0.6244173670818071,
              "sequence": "trajectory",
              "t": 56.5,
              "v": -1.206514940660714,
              "w": -0.6244173670745626
            },
            {
              "reference_v": -1.206186222868495,
              "reference_w": -0.6244717187193247,
              "sequence": "trajectory",
              "t": 56.6,
              "v": -1.2061862229093177,
              "w": -0.6244717187124572
            },
            {
              "reference_v": -1.2058669547827146,
              "reference_w": -0.6245231400982679,
              "sequence": "trajectory",
              "t": 56.7,
              "v": -1.2058669548223655,
              "w": -0.6245231400917669
            },
            {
              "reference_v": -1.2055569743003367,
              "reference_w": -0.6245717246213474,
              "sequence": "trajectory",
              "t": 56.800000000000004,
              "v": -1.205556974338824,
              "w": -0.6245717246151883
            },
            {
              "reference_v": -1.2052561195898899,
              "reference_w": -0.6246175638039098,
              "sequence": "trajectory",
              "t": 56.900000000000006,
              "v": -1.2052561196272276,
              "w": -0.6246175637980734
            },
            {
              "reference_v": -1.204964229114787,
              "reference_w": -0.6246607472880703,
              "sequence": "trajectory",
              "t": 57.0,
              "v": -1.204964229151029,
              "w": -0.6246607472825628
            },
            {
              "reference_v": -1.2046811416981213,
              "reference_w": -0.6247013628573047,
              "sequence": "trajectory",
              "t": 57.1,
              "v": -1.2046811417333372,
              "w": -0.6247013628521461
            },
            {
              "reference_v": -1.2044066965867735,
              "reference_w": -0.6247394964514568,
              "sequence": "trajectory",
              "t": 57.2,
              "v": -1.2044066966209803,
              "w": -0.6247394964466436
            },
            {
              "reference_v": -1.2041407335147,
              "reference_w": -0.6247752321821187,
              "sequence": "trajectory",
              "t": 57.300000000000004,
              "v": -1.204140733547823,
              "w": -0.6247752321776007
            },
            {
              "reference_v": -1.2038830927652606,
              "reference_w": -0.6248086523483427,
              "sequence": "trajectory",
              "t": 57.400000000000006,
              "v": -1.2038830927972788,
              "w": -0.6248086523440847
            },
            {
              "reference_v": -1.2036336152329528,
              "reference_w": -0.6248398374528569,
              "sequence": "trajectory",
              "t": 57.5,
              "v": -1.2036336152639555,
              "w": -0.6248398374488775
            },
            {
              "reference_v": -1.203392142484361,
              "reference_w": -0.6248688662187613,
              "sequence": "trajectory",
              "t": 57.6,
              "v": -1.2033921425143717,
              "w": -0.6248688662150511
            },
            {
              "reference_v": -1.20315851681765,
              "reference_w": -0.6248958156063799,
              "sequence": "trajectory",
              "t": 57.7,
              "v": -1.2031585168466874,
              "w": -0.6248958156029192
            },
            {
              "reference_v": -1.2029325813213083,
              "reference_w": -0.624920760830575,
              "sequence": "trajectory",
              "t": 57.800000000000004,
              "v": -1.2029325813493932,
              "w": -0.624920760827352
            },
            {
              "reference_v": -1.2027141799317398,
              "reference_w": -0.6249437753784229,
              "sequence": "trajectory",
              "t": 57.900000000000006,
              "v": -1.2027141799589025,
              "w": -0.6249437753754448
            },
            {
              "reference_v": -1.2025031574897234,
              "reference_w": -0.6249649310272495,
              "sequence": "trajectory",
              "t": 58.0,
              "v": -1.2025031575159932,
              "w": -0.6249649310245277
            },
            {
              "reference_v": -1.2022993597956697,
              "reference_w": -0.624984297862987,
              "sequence": "trajectory",
              "t": 58.1,
              "v": -1.2022993598210532,
              "w": -0.6249842978605065
            },
            {
              "reference_v": -1.2021026336635938,
              "reference_w": -0.6250019442988057,
              "sequence": "trajectory",
              "t": 58.2,
              "v": -1.2021026336880776,
              "w": -0.6250019442965223
            },
            {
              "reference_v": -1.201912826973758,
              "reference_w": -0.6250179370940033,
              "sequence": "trajectory",
              "t": 58.300000000000004,
              "v": -1.2019128269973751,
              "w": -0.6250179370919169
            },
            {
              "reference_v": -1.2017297887241618,
              "reference_w": -0.6250323413733794,
              "sequence": "trajectory",
              "t": 58.400000000000006,
              "v": -1.2017297887469383,
              "w": -0.6250323413714924
            },
            {
              "reference_v": -1.201553369080477,
              "reference_w": -0.6250452206467529,
              "sequence": "trajectory",
              "t": 58.5,
              "v": -1.201553369102437,
              "w": -0.6250452206450527
            },
            {
              "reference_v": -1.201383419424633,
              "reference_w": -0.6250566368287418,
              "sequence": "trajectory",
              "t": 58.6,
              "v": -1.201383419445801,
              "w": -0.6250566368272124
            },
            {
              "reference_v": -1.2012197924019583,
              "reference_w": -0.6250666502588216,
              "sequence": "trajectory",
              "t": 58.7,
              "v": -1.20121979242235,
              "w": -0.625066650257462
            },
            {
              "reference_v": -1.2010623419668192,
              "reference_w": -0.625075319721651,
              "sequence": "trajectory",
              "t": 58.800000000000004,
              "v": -1.2010623419864421,
              "w": -0.6250753197204744
            },
            {
              "reference_v": -1.2009109234267437,
              "reference_w": -0.6250827024676319,
              "sequence": "trajectory",
              "t": 58.900000000000006,
              "v": -1.2009109234456095,
              "w": -0.6250827024666399
            },
            {
              "reference_v": -1.2007653934850182,
              "reference_w": -0.6250888542336553,
              "sequence": "trajectory",
              "t": 59.0,
              "v": -1.2007653935031517,
              "w": -0.625088854232816
            },
            {
              "reference_v": -1.2006256102817372,
              "reference_w": -0.6250938292639909,
              "sequence": "trajectory",
              "t": 59.1,
              "v": -1.2006256102991648,
              "w": -0.6250938292632788
            },
            {
              "reference_v": -1.2004914334332453,
              "reference_w": -0.6250976803314326,
              "sequence": "trajectory",
              "t": 59.2,
              "v": -1.2004914334499779,
              "w": -0.6250976803308609
            },
            {
              "reference_v": -1.2003627240699284,
              "reference_w": -0.6251004587587002,
              "sequence": "trajectory",
              "t": 59.300000000000004,
              "v": -1.2003627240859842,
              "w": -0.6251004587582626
            },
            {
              "reference_v": -1.200239344872432,
              "reference_w": -0.6251022144398419,
              "sequence": "trajectory",
              "t": 59.400000000000006,
              "v": -1.200239344887843,
              "w": -0.6251022144395229
            },
            {
              "reference_v": -1.2001211601062565,
              "reference_w": -0.6251029958618434,
              "sequence": "trajectory",
              "t": 59.5,
              "v": -1.2001211601210418,
              "w": -0.6251029958616351
            },
            {
              "reference_v": -1.2000080356546516,
              "reference_w": -0.6251028501263804,
              "sequence": "trajectory",
              "t": 59.6,
              "v": -1.2000080356688045,
              "w": -0.6251028501262939
            },
            {
              "reference_v": -1.1998998390498272,
              "reference_w": -0.6251018229717106,
              "sequence": "trajectory",
              "t": 59.7,
              "v": -1.1998998390633373,
              "w": -0.6251018229717592
            },
            {
              "reference_v": -1.1997964395025082,
              "reference_w": -0.6250999587946539,
              "sequence": "trajectory",
              "t": 59.800000000000004,
              "v": -1.1997964395154024,
              "w": -0.6250999587948233
            },
            {
              "reference_v": -1.1996977079298778,
              "reference_w": -0.6250973006726178,
              "sequence": "trajectory",
              "t": 59.900000000000006,
              "v": -1.19969770794222,
              "w": -0.6250973006728665
            },
            {
              "reference_v": -1.1996035169818995,
              "reference_w": -0.6250938903856544,
              "sequence": "trajectory",
              "t": 60.0,
              "v": -1.1996035169936914,
              "w": -0.6250938903859888
            },
            {
              "reference_v": -1.1995137410657049,
              "reference_w": -0.6250897684387771,
              "sequence": "trajectory",
              "t": 60.1,
              "v": -1.1995137410769472,
              "w": -0.6250897684392022
            },
            {
              "reference_v": -1.1994282563685008,
              "reference_w": -0.6250849740841644,
              "sequence": "trajectory",
              "t": 60.2,
              "v": -1.1994282563792211,
              "w": -0.6250849740846698
            },
            {
              "reference_v": -1.1993469408788218,
              "reference_w": -0.6250795453434091,
              "sequence": "trajectory",
              "t": 60.300000000000004,
              "v": -1.199346940889056,
              "w": -0.6250795453439808
            },
            {
              "reference_v": -1.1992696744061013,
              "reference_w": -0.6250735190298033,
              "sequence": "trajectory",
              "t": 60.400000000000006,
              "v": -1.19926967441585,
              "w": -0.6250735190304434
            },
            {
              "reference_v": -1.1991963385985207,
              "reference_w": -0.6250669307706591,
              "sequence": "trajectory",
              "t": 60.5,
              "v": -1.1991963386077484,
              "w": -0.6250669307713864
            },
            {
              "reference_v": -1.1991268169592073,
              "reference_w": -0.6250598150296309,
              "sequence": "trajectory",
              "t": 60.6,
              "v": -1.1991268169679001,
              "w": -0.6250598150304549
            },
            {
              "reference_v": -1.1990609948608604,
              "reference_w": -0.6250522051289934,
              "sequence": "trajectory",
              "t": 60.7,
              "v": -1.1990609948690847,
              "w": -0.6250522051298848
            },
            {
              "reference_v": -1.198998759558892,
              "reference_w": -0.6250441332718271,
              "sequence": "trajectory",
              "t": 60.800000000000004,
              "v": -1.1989987595667326,
              "w": -0.625044133272748
            },
            {
              "reference_v": -1.198940000202936,
              "reference_w": -0.625035630564178,
              "sequence": "trajectory",
              "t": 60.900000000000006,
              "v": -1.1989400002103514,
              "w": -0.6250356305651513
            },
            {
              "reference_v": -1.1988846078463875,
              "reference_w": -0.6250267270373538,
              "sequence": "trajectory",
              "t": 61.0,
              "v": -1.1988846078533812,
              "w": -0.6250267270383795
            },
            {
              "reference_v": -1.1988324754548885,
              "reference_w": -0.6250174516699037,
              "sequence": "trajectory",
              "t": 61.1,
              "v": -1.1988324754614994,
              "w": -0.6250174516709692
            },
            {
              "reference_v": -1.1987834979131309,
              "reference_w": -0.6250078324096089,
              "sequence": "trajectory",
              "t": 61.2,
              "v": -1.1987834979193963,
              "w": -0.6250078324107018
            },
            {
              "reference_v": -1.1987375720301494,
              "reference_w": -0.6249978961953762,
              "sequence": "trajectory",
              "t": 61.300000000000004,
              "v": -1.1987375720360496,
              "w": -0.6249978961965047
            },
            {
              "reference_v": -1.1986945965430513,
              "reference_w": -0.6249876689790597,
              "sequence": "trajectory",
              "t": 61.400000000000006,
              "v": -1.1986945965485227,
              "w": -0.6249876689802484
            },
            {
              "reference_v": -1.1986544721192915,
              "reference_w": -0.6249771757471708,
              "sequence": "trajectory",
              "t": 61.5,
              "v": -1.1986544721243126,
              "w": -0.6249771757484291
            },
            {
              "reference_v": -1.1986171013576117,
              "reference_w": -0.624966440542433,
              "sequence": "trajectory",
              "t": 61.6,
              "v": -1.1986171013622806,
              "w": -0.6249664405437269
            },
            {
              "reference_v": -1.1985823887877554,
              "reference_w": -0.6249554864851398,
              "sequence": "trajectory",
              "t": 61.7,
              "v": -1.1985823887921916,
              "w": -0.6249554864864264
            },
            {
              "reference_v": -1.1985502408687703,
              "reference_w": -0.6249443357943851,
              "sequence": "trajectory",
              "t": 61.800000000000004,
              "v": -1.1985502408728987,
              "w": -0.6249443357956939
            },
            {
              "reference_v": -1.1985205659853864,
              "reference_w": -0.6249330098093635,
              "sequence": "trajectory",
              "t": 61.900000000000006,
              "v": -1.1985205659892009,
              "w": -0.6249330098106974
            },
            {
              "reference_v": -1.19849327444387,
              "reference_w": -0.6249215290102141,
              "sequence": "trajectory",
              "t": 62.0,
              "v": -1.1984932744474115,
              "w": -0.6249215290115617
            },
            {
              "reference_v": -1.198468278466348,
              "reference_w": -0.6249099130388042,
              "sequence": "trajectory",
              "t": 62.1,
              "v": -1.1984682784696685,
              "w": -0.6249099130401506
            },
            {
              "reference_v": -1.198445492183942,
              "reference_w": -0.6248981807193146,
              "sequence": "trajectory",
              "t": 62.2,
              "v": -1.1984454921870262,
              "w": -0.624898180720665
            },
            {
              "reference_v": -1.1984248316286028,
              "reference_w": -0.6248863500786683,
              "sequence": "trajectory",
              "t": 62.300000000000004,
              "v": -1.1984248316313606,
              "w": -0.6248863500800508
            },
            {
              "reference_v": -1.1984062147237697,
              "reference_w": -0.624874438366769,
              "sequence": "trajectory",
              "t": 62.400000000000006,
              "v": -1.1984062147261292,
              "w": -0.6248744383682061
            },
            {
              "reference_v": -1.1983895612739879,
              "reference_w": -0.624862462076511,
              "sequence": "trajectory",
              "t": 62.5,
              "v": -1.1983895612760174,
              "w": -0.6248624620779833
            },
            {
              "reference_v": -1.1983747929536177,
              "reference_w": -0.6248504369635259,
              "sequence": "trajectory",
              "t": 62.6,
              "v": -1.198374792955517,
              "w": -0.6248504369649743
            },
            {
              "reference_v": -1.1983618332947121,
              "reference_w": -0.6248383780656472,
              "sequence": "trajectory",
              "t": 62.7,
              "v": -1.198361833296468,
              "w": -0.6248383780670768
            },
            {
              "reference_v": -1.1983506076730668,
              "reference_w": -0.6248262997223964,
              "sequence": "trajectory",
              "t": 62.800000000000004,
              "v": -1.198350607674607,
              "w": -0.6248262997238297
            },
            {
              "reference_v": -1.1983410432938277,
              "reference_w": -0.6248142155940812,
              "sequence": "trajectory",
              "t": 62.900000000000006,
              "v": -1.1983410432951584,
              "w": -0.6248142155955172
            },
            {
              "reference_v": -1.1983330691763194,
              "reference_w": -0.624802138680608,
              "sequence": "trajectory",
              "t": 63.0,
              "v": -1.1983330691775105,
              "w": -0.6248021386820294
            },
            {
              "reference_v": -1.1983266161379151,
              "reference_w": -0.6247900813400832,
              "sequence": "trajectory",
              "t": 63.1,
              "v": -1.1983266161390136,
              "w": -0.624790081341479
            },
            {
              "reference_v": -1.1983216167769937,
              "reference_w": -0.6247780553071797,
              "sequence": "trajectory",
              "t": 63.2,
              "v": -1.1983216167779402,
              "w": -0.6247780553085651
            },
            {
              "reference_v": -1.1983180054549942,
              "reference_w": -0.6247660717112709,
              "sequence": "trajectory",
              "t": 63.300000000000004,
              "v": -1.1983180054556466,
              "w": -0.6247660717126826
            },
            {
              "reference_v": -1.1983157182777082,
              "reference_w": -0.6247541410943067,
              "sequence": "trajectory",
              "t": 63.400000000000006,
              "v": -1.1983157182779751,
              "w": -0.6247541410957687
            },
            {
              "reference_v": -1.1983146930759472,
              "reference_w": -0.6247422734283997,
              "sequence": "trajectory",
              "t": 63.5,
              "v": -1.198314693075937,
              "w": -0.6247422734298853
            },
            {
              "reference_v": -1.1983148693857204,
              "reference_w": -0.6247304781330937,
              "sequence": "trajectory",
              "t": 63.6,
              "v": -1.1983148693857126,
              "w": -0.6247304781345333
            },
            {
              "reference_v": -1.1983161884280202,
              "reference_w": -0.6247187640922971,
              "sequence": "trajectory",
              "t": 63.7,
              "v": -1.1983161884280098,
              "w": -0.6247187640936926
            },
            {
              "reference_v": -1.1983185930869573,
              "reference_w": -0.6247071396712036,
              "sequence": "trajectory",
              "t": 63.800000000000004,
              "v": -1.1983185930868177,
              "w": -0.6247071396725881
            },
            {
              "reference_v": -1.198322027887878,
              "reference_w": -0.6246956127327986,
              "sequence": "trajectory",
              "t": 63.900000000000006,
              "v": -1.1983220278875941,
              "w": -0.6246956127341753
            },
            {
              "reference_v": -1.1983264389752757,
              "reference_w": -0.6246841906539928,
              "sequence": "trajectory",
              "t": 64.0,
              "v": -1.1983264389749244,
              "w": -0.6246841906553462
            },
            {
              "reference_v": -1.1983317740900152,
              "reference_w": -0.6246728803415393,
              "sequence": "trajectory",
              "t": 64.10000000000001,
              "v": -1.1983317740896868,
              "w": -0.6246728803428508
            },
            {
              "reference_v": -1.19833798254609,
              "reference_w": -0.624661688247659,
              "sequence": "trajectory",
              "t": 64.2,
              "v": -1.198337982545764,
              "w": -0.6246616882489333
            },
            {
              "reference_v": -1.1983450152068222,
              "reference_w": -0.6246506203854091,
              "sequence": "trajectory",
              "t": 64.3,
              "v": -1.198345015206334,
              "w": -0.6246506203866811
            },
            {
              "reference_v": -1.198352824460632,
              "reference_w": -0.6246396823437721,
              "sequence": "trajectory",
              "t": 64.4,
              "v": -1.198352824459776,
              "w": -0.6246396823450852
            },
            {
              "reference_v": -1.1983613641965054,
              "reference_w": -0.6246288793024454,
              "sequence": "trajectory",
              "t": 64.5,
              "v": -1.1983613641952289,
              "w": -0.6246288793038114
            },
            {
              "reference_v": -1.1983705897792858,
              "reference_w": -0.6246182160463113,
              "sequence": "trajectory",
              "t": 64.60000000000001,
              "v": -1.1983705897778305,
              "w": -0.6246182160476805
            },
            {
              "reference_v": -1.1983804580249202,
              "reference_w": -0.6246076969795663,
              "sequence": "trajectory",
              "t": 64.7,
              "v": -1.198380458023678,
              "w": -0.6246076969808576
            },
            {
              "reference_v": -1.1983909271756779,
              "reference_w": -0.6245973261395127,
              "sequence": "trajectory",
              "t": 64.8,
              "v": -1.1983909271745359,
              "w": -0.6245973261407503
            },
            {
              "reference_v": -1.1984019568735296,
              "reference_w": -0.6245871072103978,
              "sequence": "trajectory",
              "t": 64.9,
              "v": -1.198401956872326,
              "w": -0.6245871072116163
            },
            {
              "reference_v": -1.1984135081347276,
              "reference_w": -0.6245770435366741,
              "sequence": "trajectory",
              "t": 65.0,
              "v": -1.1984135081334317,
              "w": -0.6245770435378787
            },
            {
              "reference_v": -1.1984255433241426,
              "reference_w": -0.6245671381359754,
              "sequence": "trajectory",
              "t": 65.10000000000001,
              "v": -1.1984255433228426,
              "w": -0.6245671381371519
            },
            {
              "reference_v": -1.1984380261293446,
              "reference_w": -0.6245573937118502,
              "sequence": "trajectory",
              "t": 65.2,
              "v": -1.198438026128174,
              "w": -0.6245573937129769
            },
            {
              "reference_v": -1.1984509215346,
              "reference_w": -0.6245478126661954,
              "sequence": "trajectory",
              "t": 65.3,
              "v": -1.198450921533586,
              "w": -0.6245478126672686
            },
            {
              "reference_v": -1.19846419579465,
              "reference_w": -0.6245383971114276,
              "sequence": "trajectory",
              "t": 65.4,
              "v": -1.19846419579363,
              "w": -0.6245383971124739
            },
            {
              "reference_v": -1.1984778164083707,
              "reference_w": -0.6245291488823784,
              "sequence": "trajectory",
              "t": 65.5,
              "v": -1.1984778164070515,
              "w": -0.6245291488834464
            },
            {
              "reference_v": -1.198491752092426,
              "reference_w": -0.6245200695479043,
              "sequence": "trajectory",
              "t": 65.60000000000001,
              "v": -1.1984917520905751,
              "w": -0.6245200695490323
            },
            {
              "reference_v": -1.1985059727550194,
              "reference_w": -0.6245111604221977,
              "sequence": "trajectory",
              "t": 65.7,
              "v": -1.1985059727526925,
              "w": -0.6245111604233772
            },
            {
              "reference_v": -1.1985204494698503,
              "reference_w": -0.6245024225757888,
              "sequence": "trajectory",
              "t": 65.8,
              "v": -1.1985204494674842,
              "w": -0.6245024225769491
            },
            {
              "reference_v": -1.1985351544503848,
              "reference_w": -0.6244938568462262,
              "sequence": "trajectory",
              "t": 65.9,
              "v": -1.1985351544484912,
              "w": -0.6244938568472841
            },
            {
              "reference_v": -1.1985500610243593,
              "reference_w": -0.6244854638484535,
              "sequence": "trajectory",
              "t": 66.0,
              "v": -1.1985500610226663,
              "w": -0.6244854638494545
            },
            {
              "reference_v": -1.198565143606124,
              "reference_w": -0.6244772439852844,
              "sequence": "trajectory",
              "t": 66.10000000000001,
              "v": -1.1985651436044193,
              "w": -0.6244772439862638
            },
            {
              "reference_v": -1.19858037767154,
              "reference_w": -0.6244691974572066,
              "sequence": "trajectory",
              "t": 66.2,
              "v": -1.1985803776697823,
              "w": -0.6244691974581692
            },
            {
              "reference_v": -1.1985957397324434,
              "reference_w": -0.6244613242719984,
              "sequence": "trajectory",
              "t": 66.3,
              "v": -1.1985957397307117,
              "w": -0.6244613242729357
            },
            {
              "reference_v": -1.1986112073111057,
              "reference_w": -0.6244536242541279,
              "sequence": "trajectory",
              "t": 66.4,
              "v": -1.1986112073095465,
              "w": -0.6244536242550239
            },
            {
              "reference_v": -1.198626758914959,
              "reference_w": -0.6244460970538686,
              "sequence": "trajectory",
              "t": 66.5,
              "v": -1.1986267589136408,
              "w": -0.6244460970547162
            },
            {
              "reference_v": -1.198642374011379,
              "reference_w": -0.6244387421561695,
              "sequence": "trajectory",
              "t": 66.60000000000001,
              "v": -1.1986423740101888,
              "w": -0.6244387421569814
            },
            {
              "reference_v": -1.1986580330026,
              "reference_w": -0.6244315588892769,
              "sequence": "trajectory",
              "t": 66.7,
              "v": -1.1986580330012562,
              "w": -0.6244315588900841
            },
            {
              "reference_v": -1.1986737172008446,
              "reference_w": -0.624424546433104,
              "sequence": "trajectory",
              "t": 66.8,
              "v": -1.198673717199035,
              "w": -0.6244245464339407
            },
            {
              "reference_v": -1.1986894088037372,
              "reference_w": -0.624417703827345,
              "sequence": "trajectory",
              "t": 66.9,
              "v": -1.1986894088013351,
              "w": -0.6244177038282255
            },
            {
              "reference_v": -1.1987050908700847,
              "reference_w": -0.6244110299793318,
              "sequence": "trajectory",
              "t": 67.0,
              "v": -1.1987050908673296,
              "w": -0.6244110299802305
            },
            {
              "reference_v": -1.198720747296098,
              "reference_w": -0.6244045236716278,
              "sequence": "trajectory",
              "t": 67.10000000000001,
              "v": -1.1987207472935606,
              "w": -0.6244045236724828
            },
            {
              "reference_v": -1.1987363627921326,
              "reference_w": -0.6243981835693567,
              "sequence": "trajectory",
              "t": 67.2,
              "v": -1.1987363627902246,
              "w": -0.624398183570124
            },
            {
              "reference_v": -1.1987519228595223,
              "reference_w": -0.6243920082273179,
              "sequence": "trajectory",
              "t": 67.3,
              "v": -1.1987519228577428,
              "w": -0.6243920082280531
            },
            {
              "reference_v": -1.198767413765407,
              "reference_w": -0.6243859960971228,
              "sequence": "trajectory",
              "t": 67.4,
              "v": -1.1987674137636315,
              "w": -0.6243859960978391
            },
            {
              "reference_v": -1.1987828225214618,
              "reference_w": -0.624380145533708,
              "sequence": "trajectory",
              "t": 67.5,
              "v": -1.1987828225196802,
              "w": -0.6243801455344058
            },
            {
              "reference_v": -1.1987981368611718,
              "reference_w": -0.6243744548018171,
              "sequence": "trajectory",
              "t": 67.60000000000001,
              "v": -1.1987981368594451,
              "w": -0.6243744548024944
            },
            {
              "reference_v": -1.1988133452176641,
              "reference_w": -0.6243689220822501,
              "sequence": "trajectory",
              "t": 67.7,
              "v": -1.1988133452160705,
              "w": -0.6243689220829043
            },
            {
              "reference_v": -1.1988284367018913,
              "reference_w": -0.6243635454778904,
              "sequence": "trajectory",
              "t": 67.8,
              "v": -1.1988284367004425,
              "w": -0.6243635454785214
            },
            {
              "reference_v": -1.198843401081084,
              "reference_w": -0.6243583230195215,
              "sequence": "trajectory",
              "t": 67.9,
              "v": -1.1988434010796813,
              "w": -0.6243583230201328
            },
            {
              "reference_v": -1.1988582287575165,
              "reference_w": -0.6243532526714378,
              "sequence": "trajectory",
              "t": 68.0,
              "v": -1.198858228755983,
              "w": -0.624353252672036
            },
            {
              "reference_v": -1.1988729107476293,
              "reference_w": -0.6243483323368525,
              "sequence": "trajectory",
              "t": 68.10000000000001,
              "v": -1.1988729107458111,
              "w": -0.6243483323374434
            },
            {
              "reference_v": -1.1988874386615518,
              "reference_w": -0.6243435598631047,
              "sequence": "trajectory",
              "t": 68.2,
              "v": -1.198887438659447,
              "w": -0.6243435598636886
            },
            {
              "reference_v": -1.1989018046830713,
              "reference_w": -0.6243389330466691,
              "sequence": "trajectory",
              "t": 68.3,
              "v": -1.1989018046809021,
              "w": -0.6243389330472385
            },
            {
              "reference_v": -1.19891600155009,
              "reference_w": -0.6243344496379698,
              "sequence": "trajectory",
              "t": 68.4,
              "v": -1.1989160015481948,
              "w": -0.6243344496385136
            },
            {
              "reference_v": -1.1989300225356136,
              "reference_w": -0.6243301073460036,
              "sequence": "trajectory",
              "t": 68.5,
              "v": -1.1989300225339983,
              "w": -0.6243301073465218
            },
            {
              "reference_v": -1.1989438614282495,
              "reference_w": -0.6243259038428085,
              "sequence": "trajectory",
              "t": 68.60000000000001,
              "v": -1.1989438614266585,
              "w": -0.624325903843311
            },
            {
              "reference_v": -1.1989575125131662,
              "reference_w": -0.6243218367677558,
              "sequence": "trajectory",
              "t": 68.7,
              "v": -1.1989575125115892,
              "w": -0.6243218367682418
            },
            {
              "reference_v": -1.1989709705545903,
              "reference_w": -0.6243179037316169,
              "sequence": "trajectory",
              "t": 68.8,
              "v": -1.1989709705530402,
              "w": -0.6243179037320876
            },
            {
              "reference_v": -1.1989842307777354,
              "reference_w": -0.6243141023205051,
              "sequence": "trajectory",
              "t": 68.9,
              "v": -1.1989842307762448,
              "w": -0.6243141023209632
            },
            {
              "reference_v": -1.1989972888513603,
              "reference_w": -0.6243104300996418,
              "sequence": "trajectory",
              "t": 69.0,
              "v": -1.1989972888499452,
              "w": -0.6243104301000886
            },
            {
              "reference_v": -1.1990101408706646,
              "reference_w": -0.6243068846169568,
              "sequence": "trajectory",
              "t": 69.10000000000001,
              "v": -1.199010140869297,
              "w": -0.6243068846173906
            },
            {
              "reference_v": -1.1990227833405394,
              "reference_w": -0.6243034634065305,
              "sequence": "trajectory",
              "t": 69.2,
              "v": -1.1990227833391525,
              "w": -0.6243034634069462
            },
            {
              "reference_v": -1.1990352131591928,
              "reference_w": -0.6243001639918802,
              "sequence": "trajectory",
              "t": 69.3,
              "v": -1.199035213157721,
              "w": -0.6243001639922728
            },
            {
              "reference_v": -1.1990474276021736,
              "reference_w": -0.6242969838890994,
              "sequence": "trajectory",
              "t": 69.4,
              "v": -1.1990474276006098,
              "w": -0.6242969838894689
            },
            {
              "reference_v": -1.1990594243068076,
              "reference_w": -0.624293920609854,
              "sequence": "trajectory",
              "t": 69.5,
              "v": -1.199059424305238,
              "w": -0.6242939206102074
            },
            {
              "reference_v": -1.19907120125707,
              "reference_w": -0.6242909716642414,
              "sequence": "trajectory",
              "t": 69.60000000000001,
              "v": -1.1990712012556277,
              "w": -0.6242909716645894
            },
            {
              "reference_v": -1.1990827567689046,
              "reference_w": -0.6242881345635164,
              "sequence": "trajectory",
              "t": 69.7,
              "v": -1.1990827567675677,
              "w": -0.6242881345638576
            },
            {
              "reference_v": -1.1990940894754583,
              "reference_w": -0.6242854068226489,
              "sequence": "trajectory",
              "t": 69.8,
              "v": -1.1990940894741475,
              "w": -0.6242854068229776
            },
            {
              "reference_v": -1.1991051983129482,
              "reference_w": -0.624282785962772,
              "sequence": "trajectory",
              "t": 69.9,
              "v": -1.19910519831166,
              "w": -0.6242827859630874
            },
            {
              "reference_v": -1.199116082507129,
              "reference_w": -0.6242802695135166,
              "sequence": "trajectory",
              "t": 70.0,
              "v": -1.199116082505871,
              "w": -0.6242802695138211
            },
            {
              "reference_v": -1.1991267415598652,
              "reference_w": -0.624277855015212,
              "sequence": "trajectory",
              "t": 70.10000000000001,
              "v": -1.199126741558649,
              "w": -0.6242778550155093
            },
            {
              "reference_v": -1.1991371752361308,
              "reference_w": -0.6242755400209699,
              "sequence": "trajectory",
              "t": 70.2,
              "v": -1.199137175234957,
              "w": -0.6242755400212604
            },
            {
              "reference_v": -1.199147383551347,
              "reference_w": -0.6242733220986477,
              "sequence": "trajectory",
              "t": 70.3,
              "v": -1.1991473835501993,
              "w": -0.6242733220989267
            },
            {
              "reference_v": -1.1991573667590676,
              "reference_w": -0.6242711988326982,
              "sequence": "trajectory",
              "t": 70.4,
              "v": -1.1991573667579192,
              "w": -0.6242711988329581
            },
            {
              "reference_v": -1.1991671253390124,
              "reference_w": -0.6242691678259107,
              "sequence": "trajectory",
              "t": 70.5,
              "v": -1.1991671253378464,
              "w": -0.6242691678261469
            },
            {
              "reference_v": -1.199176659985458,
              "reference_w": -0.6242672267010513,
              "sequence": "trajectory",
              "t": 70.60000000000001,
              "v": -1.1991766599842888,
              "w": -0.6242672267012683
            },
            {
              "reference_v": -1.19918597159599,
              "reference_w": -0.6242653731024069,
              "sequence": "trajectory",
              "t": 70.7,
              "v": -1.199185971594863,
              "w": -0.6242653731026189
            },
            {
              "reference_v": -1.1991950612606197,
              "reference_w": -0.6242636046972414,
              "sequence": "trajectory",
              "t": 70.8,
              "v": -1.1991950612595614,
              "w": -0.6242636046974563
            },
            {
              "reference_v": -1.1992039302511799,
              "reference_w": -0.6242619191771389,
              "sequence": "trajectory",
              "t": 70.9,
              "v": -1.1992039302501485,
              "w": -0.6242619191773452
            },
            {
              "reference_v": -1.1992125800108917,
              "reference_w": -0.624260314259213,
              "sequence": "trajectory",
              "t": 71.0,
              "v": -1.1992125800098845,
              "w": -0.6242603142594093
            },
            {
              "reference_v": -1.1992210121445521,
              "reference_w": -0.6242587876873095,
              "sequence": "trajectory",
              "t": 71.10000000000001,
              "v": -1.1992210121435702,
              "w": -0.624258787687497
            },
            {
              "reference_v": -1.1992292284088606,
              "reference_w": -0.6242573372330776,
              "sequence": "trajectory",
              "t": 71.2,
              "v": -1.1992292284079067,
              "w": -0.6242573372332598
            },
            {
              "reference_v": -1.1992372307030927,
              "reference_w": -0.6242559606969706,
              "sequence": "trajectory",
              "t": 71.3,
              "v": -1.1992372307021677,
              "w": -0.6242559606971491
            },
            {
              "reference_v": -1.199245021060076,
              "reference_w": -0.6242546559091618,
              "sequence": "trajectory",
              "t": 71.4,
              "v": -1.1992450210591765,
              "w": -0.6242546559093329
            },
            {
              "reference_v": -1.1992526016374652,
              "reference_w": -0.62425342073038,
              "sequence": "trajectory",
              "t": 71.5,
              "v": -1.199252601636584,
              "w": -0.6242534207305367
            },
            {
              "reference_v": -1.1992599747093105,
              "reference_w": -0.6242522530526725,
              "sequence": "trajectory",
              "t": 71.60000000000001,
              "v": -1.1992599747084427,
              "w": -0.6242522530528095
            },
            {
              "reference_v": -1.1992671426579207,
              "reference_w": -0.6242511508000996,
              "sequence": "trajectory",
              "t": 71.7,
              "v": -1.1992671426570685,
              "w": -0.6242511508002201
            },
            {
              "reference_v": -1.199274107966015,
              "reference_w": -0.6242501119293676,
              "sequence": "trajectory",
              "t": 71.8,
              "v": -1.1992741079651894,
              "w": -0.6242501119294843
            },
            {
              "reference_v": -1.199280873209163,
              "reference_w": -0.6242491344304059,
              "sequence": "trajectory",
              "t": 71.9,
              "v": -1.1992808732083713,
              "w": -0.6242491344305273
            },
            {
              "reference_v": -1.1992874410484857,
              "reference_w": -0.6242482163268671,
              "sequence": "trajectory",
              "t": 72.0,
              "v": -1.1992874410477168,
              "w": -0.6242482163269824
            },
            {
              "reference_v": -1.199293814223581,
              "reference_w": -0.6242473556765219,
              "sequence": "trajectory",
              "t": 72.10000000000001,
              "v": -1.1992938142228344,
              "w": -0.6242473556766299
            },
            {
              "reference_v": -1.1992999955457904,
              "reference_w": -0.6242465505716768,
              "sequence": "trajectory",
              "t": 72.2,
              "v": -1.1992999955450658,
              "w": -0.6242465505717786
            },
            {
              "reference_v": -1.199305987891677,
              "reference_w": -0.6242457991394922,
              "sequence": "trajectory",
              "t": 72.3,
              "v": -1.1993059878909733,
              "w": -0.6242457991395908
            },
            {
              "reference_v": -1.1993117941967602,
              "reference_w": -0.6242450995422586,
              "sequence": "trajectory",
              "t": 72.4,
              "v": -1.1993117941960765,
              "w": -0.6242450995423551
            },
            {
              "reference_v": -1.1993174174494967,
              "reference_w": -0.6242444499776174,
              "sequence": "trajectory",
              "t": 72.5,
              "v": -1.199317417448834,
              "w": -0.6242444499777083
            },
            {
              "reference_v": -1.199322860685506,
              "reference_w": -0.6242438486787296,
              "sequence": "trajectory",
              "t": 72.60000000000001,
              "v": -1.1993228606848658,
              "w": -0.624243848678809
            },
            {
              "reference_v": -1.1993281269820262,
              "reference_w": -0.6242432939144004,
              "sequence": "trajectory",
              "t": 72.7,
              "v": -1.1993281269814093,
              "w": -0.6242432939144644
            },
            {
              "reference_v": -1.1993332194525987,
              "reference_w": -0.6242427839891608,
              "sequence": "trajectory",
              "t": 72.8,
              "v": -1.199333219452004,
              "w": -0.6242427839892136
            },
            {
              "reference_v": -1.1993381412419752,
              "reference_w": -0.6242423172433158,
              "sequence": "trajectory",
              "t": 72.9,
              "v": -1.1993381412413984,
              "w": -0.6242423172433688
            },
            {
              "reference_v": -1.1993428955212362,
              "reference_w": -0.6242418920529597,
              "sequence": "trajectory",
              "t": 73.0,
              "v": -1.199342895520676,
              "w": -0.6242418920530162
            },
            {
              "reference_v": -1.199347485483133,
              "reference_w": -0.6242415068299269,
              "sequence": "trajectory",
              "t": 73.10000000000001,
              "v": -1.1993474854825912,
              "w": -0.6242415068299788
            },
            {
              "reference_v": -1.199351914337637,
              "reference_w": -0.6242411600216969,
              "sequence": "trajectory",
              "t": 73.2,
              "v": -1.199351914337114,
              "w": -0.624241160021744
            },
            {
              "reference_v": -1.1993561853076806,
              "reference_w": -0.6242408501113119,
              "sequence": "trajectory",
              "t": 73.3,
              "v": -1.1993561853071748,
              "w": -0.6242408501113554
            },
            {
              "reference_v": -1.199360301625095,
              "reference_w": -0.6242405756172312,
              "sequence": "trajectory",
              "t": 73.4,
              "v": -1.1993603016246035,
              "w": -0.6242405756172738
            },
            {
              "reference_v": -1.1993642665267397,
              "reference_w": -0.6242403350931641,
              "sequence": "trajectory",
              "t": 73.5,
              "v": -1.199364266526262,
              "w": -0.6242403350932056
            },
            {
              "reference_v": -1.1993680832508198,
              "reference_w": -0.6242401271278678,
              "sequence": "trajectory",
              "t": 73.60000000000001,
              "v": -1.1993680832503604,
              "w": -0.6242401271279048
            },
            {
              "reference_v": -1.1993717550333873,
              "reference_w": -0.6242399503449172,
              "sequence": "trajectory",
              "t": 73.7,
              "v": -1.1993717550329521,
              "w": -0.6242399503449442
            },
            {
              "reference_v": -1.1993752851050155,
              "reference_w": -0.6242398034024493,
              "sequence": "trajectory",
              "t": 73.8,
              "v": -1.1993752851046064,
              "w": -0.6242398034024643
            },
            {
              "reference_v": -1.1993786766876389,
              "reference_w": -0.6242396849928872,
              "sequence": "trajectory",
              "t": 73.9,
              "v": -1.1993786766872498,
              "w": -0.6242396849928955
            },
            {
              "reference_v": -1.1993819329915516,
              "reference_w": -0.6242395938426466,
              "sequence": "trajectory",
              "t": 74.0,
              "v": -1.1993819329911701,
              "w": -0.6242395938426584
            },
            {
              "reference_v": -1.1993850572125568,
              "reference_w": -0.6242395287118292,
              "sequence": "trajectory",
              "t": 74.10000000000001,
              "v": -1.1993850572121847,
              "w": -0.6242395287118429
            },
            {
              "reference_v": -1.1993880525293177,
              "reference_w": -0.6242394883938563,
              "sequence": "trajectory",
              "t": 74.2,
              "v": -1.19938805252896,
              "w": -0.6242394883938671
            },
            {
              "reference_v": -1.1993909221008259,
              "reference_w": -0.6242394717151104,
              "sequence": "trajectory",
              "t": 74.3,
              "v": -1.1993909221004835,
              "w": -0.624239471715118
            },
            {
              "reference_v": -1.1993936690640108,
              "reference_w": -0.624239477534568,
              "sequence": "trajectory",
              "t": 74.4,
              "v": -1.1993936690636806,
              "w": -0.6242394775345741
            },
            {
              "reference_v": -1.1993962965314944,
              "reference_w": -0.6242395047434058,
              "sequence": "trajectory",
              "t": 74.5,
              "v": -1.1993962965311713,
              "w": -0.624239504743413
            },
            {
              "reference_v": -1.1993988075894817,
              "reference_w": -0.6242395522645954,
              "sequence": "trajectory",
              "t": 74.60000000000001,
              "v": -1.199398807589166,
              "w": -0.6242395522646035
            },
            {
              "reference_v": -1.1994012052957916,
              "reference_w": -0.6242396190524792,
              "sequence": "trajectory",
              "t": 74.7,
              "v": -1.1994012052954903,
              "w": -0.6242396190524842
            },
            {
              "reference_v": -1.1994034926780155,
              "reference_w": -0.6242397040923334,
              "sequence": "trajectory",
              "t": 74.8,
              "v": -1.1994034926777395,
              "w": -0.6242397040923295
            },
            {
              "reference_v": -1.1994056727318,
              "reference_w": -0.6242398063999198,
              "sequence": "trajectory",
              "t": 74.9,
              "v": -1.1994056727315539,
              "w": -0.6242398063999043
            },
            {
              "reference_v": -1.1994077484192407,
              "reference_w": -0.6242399250210309,
              "sequence": "trajectory",
              "t": 75.0,
              "v": -1.1994077484190155,
              "w": -0.6242399250210083
            },
            {
              "reference_v": -1.1994097226673823,
              "reference_w": -0.6242400590310292,
              "sequence": "trajectory",
              "t": 75.10000000000001,
              "v": -1.1994097226671587,
              "w": -0.6242400590310104
            },
            {
              "reference_v": -1.1994115983668165,
              "reference_w": -0.6242402075343879,
              "sequence": "trajectory",
              "t": 75.2,
              "v": -1.1994115983665894,
              "w": -0.6242402075343756
            },
            {
              "reference_v": -1.199413378370432,
              "reference_w": -0.6242403696641963,
              "sequence": "trajectory",
              "t": 75.3,
              "v": -1.1994133783702143,
              "w": -0.6242403696641827
            },
            {
              "reference_v": -1.1994150654922766,
              "reference_w": -0.6242405445816537,
              "sequence": "trajectory",
              "t": 75.4,
              "v": -1.1994150654920712,
              "w": -0.6242405445816378
            },
            {
              "reference_v": -1.1994166625064535,
              "reference_w": -0.6242407314755966,
              "sequence": "trajectory",
              "t": 75.5,
              "v": -1.199416662506258,
              "w": -0.6242407314755793
            },
            {
              "reference_v": -1.1994181721461508,
              "reference_w": -0.6242409295619952,
              "sequence": "trajectory",
              "t": 75.60000000000001,
              "v": -1.1994181721459567,
              "w": -0.6242409295619802
            },
            {
              "reference_v": -1.199419597102749,
              "reference_w": -0.6242411380834546,
              "sequence": "trajectory",
              "t": 75.7,
              "v": -1.199419597102551,
              "w": -0.6242411380834438
            },
            {
              "reference_v": -1.1994209400250262,
              "reference_w": -0.6242413563087073,
              "sequence": "trajectory",
              "t": 75.8,
              "v": -1.1994209400248288,
              "w": -0.6242413563086989
            },
            {
              "reference_v": -1.1994222035184527,
              "reference_w": -0.6242415835321015,
              "sequence": "trajectory",
              "t": 75.9,
              "v": -1.1994222035182718,
              "w": -0.6242415835320894
            },
            {
              "reference_v": -1.199423390144571,
              "reference_w": -0.6242418190730861,
              "sequence": "trajectory",
              "t": 76.0,
              "v": -1.1994233901444245,
              "w": -0.6242418190730628
            },
            {
              "reference_v": -1.1994245024204462,
              "reference_w": -0.624242062275696,
              "sequence": "trajectory",
              "t": 76.10000000000001,
              "v": -1.1994245024203414,
              "w": -0.6242420622756585
            },
            {
              "reference_v": -1.1994255428181873,
              "reference_w": -0.6242423125080394,
              "sequence": "trajectory",
              "t": 76.2,
              "v": -1.199425542818109,
              "w": -0.6242423125079934
            },
            {
              "reference_v": -1.1994265137645248,
              "reference_w": -0.6242425691617893,
              "sequence": "trajectory",
              "t": 76.3,
              "v": -1.1994265137644393,
              "w": -0.6242425691617486
            },
            {
              "reference_v": -1.1994274176404411,
              "reference_w": -0.6242428316516826,
              "sequence": "trajectory",
              "t": 76.4,
              "v": -1.1994274176403292,
              "w": -0.624242831651655
            },
            {
              "reference_v": -1.199428256780898,
              "reference_w": -0.6242430994150074,
              "sequence": "trajectory",
              "t": 76.5,
              "v": -1.199428256780789,
              "w": -0.6242430994149807
            },
            {
              "reference_v": -1.1994290334747304,
              "reference_w": -0.6242433719110483,
              "sequence": "trajectory",
              "t": 76.60000000000001,
              "v": -1.1994290334746294,
              "w": -0.6242433719110205
            },
            {
              "reference_v": -1.1994297499644024,
              "reference_w": -0.6242436486206151,
              "sequence": "trajectory",
              "t": 76.7,
              "v": -1.1994297499643112,
              "w": -0.6242436486205859
            },
            {
              "reference_v": -1.19943040844594,
              "reference_w": -0.6242439290455247,
              "sequence": "trajectory",
              "t": 76.80000000000001,
              "v": -1.1994304084458485,
              "w": -0.6242439290454972
            },
            {
              "reference_v": -1.1994310110688735,
              "reference_w": -0.6242442127081009,
              "sequence": "trajectory",
              "t": 76.9,
              "v": -1.1994310110687678,
              "w": -0.6242442127080793
            },
            {
              "reference_v": -1.199431559936244,
              "reference_w": -0.6242444991506747,
              "sequence": "trajectory",
              "t": 77.0,
              "v": -1.199431559936119,
              "w": -0.6242444991506606
            },
            {
              "reference_v": -1.1994320571046655,
              "reference_w": -0.6242447879350846,
              "sequence": "trajectory",
              "t": 77.10000000000001,
              "v": -1.199432057104533,
              "w": -0.6242447879350744
            },
            {
              "reference_v": -1.1994325045844396,
              "reference_w": -0.6242450786421796,
              "sequence": "trajectory",
              "t": 77.2,
              "v": -1.1994325045843266,
              "w": -0.6242450786421649
            },
            {
              "reference_v": -1.1994329043397158,
              "reference_w": -0.6242453708713258,
              "sequence": "trajectory",
              "t": 77.30000000000001,
              "v": -1.1994329043396532,
              "w": -0.6242453708712972
            },
            {
              "reference_v": -1.199433258288688,
              "reference_w": -0.6242456642399189,
              "sequence": "trajectory",
              "t": 77.4,
              "v": -1.1994332582886915,
              "w": -0.6242456642398714
            },
            {
              "reference_v": -1.1994335683038222,
              "reference_w": -0.6242459583829039,
              "sequence": "trajectory",
              "t": 77.5,
              "v": -1.1994335683038762,
              "w": -0.6242459583828422
            },
            {
              "reference_v": -1.1994338362121106,
              "reference_w": -0.6242462529523038,
              "sequence": "trajectory",
              "t": 77.60000000000001,
              "v": -1.1994338362121653,
              "w": -0.6242462529522435
            },
            {
              "reference_v": -1.1994340637953413,
              "reference_w": -0.6242465476167594,
              "sequence": "trajectory",
              "t": 77.7,
              "v": -1.199434063795342,
              "w": -0.6242465476167168
            },
            {
              "reference_v": -1.199434252790382,
              "reference_w": -0.6242468420610788,
              "sequence": "trajectory",
              "t": 77.80000000000001,
              "v": -1.19943425279035,
              "w": -0.6242468420610477
            },
            {
              "reference_v": -1.199434404889692,
              "reference_w": -0.624247135985736,
              "sequence": "trajectory",
              "t": 77.9,
              "v": -1.1994344048896592,
              "w": -0.6242471359857061
            },
            {
              "reference_v": -1.1994345217416855,
              "reference_w": -0.6242474291064235,
              "sequence": "trajectory",
              "t": 78.0,
              "v": -1.1994345217416607,
              "w": -0.6242474291063926
            },
            {
              "reference_v": -1.199434604951107,
              "reference_w": -0.6242477211536241,
              "sequence": "trajectory",
              "t": 78.10000000000001,
              "v": -1.1994346049510902,
              "w": -0.6242477211535923
            },
            {
              "reference_v": -1.1994346560795008,
              "reference_w": -0.6242480118721625,
              "sequence": "trajectory",
              "t": 78.2,
              "v": -1.1994346560794749,
              "w": -0.6242480118721339
            },
            {
              "reference_v": -1.1994346766456632,
              "reference_w": -0.6242483010207752,
              "sequence": "trajectory",
              "t": 78.30000000000001,
              "v": -1.1994346766456052,
              "w": -0.6242483010207551
            },
            {
              "reference_v": -1.199434668126131,
              "reference_w": -0.6242485883716845,
              "sequence": "trajectory",
              "t": 78.4,
              "v": -1.1994346681260288,
              "w": -0.6242485883716757
            },
            {
              "reference_v": -1.1994346319556994,
              "reference_w": -0.6242488737101762,
              "sequence": "trajectory",
              "t": 78.5,
              "v": -1.1994346319555647,
              "w": -0.6242488737101761
            },
            {
              "reference_v": -1.1994345695279662,
              "reference_w": -0.6242491568341837,
              "sequence": "trajectory",
              "t": 78.60000000000001,
              "v": -1.1994345695278348,
              "w": -0.6242491568341838
            },
            {
              "reference_v": -1.1994344821958933,
              "reference_w": -0.6242494375538777,
              "sequence": "trajectory",
              "t": 78.7,
              "v": -1.1994344821958156,
              "w": -0.6242494375538661
            },
            {
              "reference_v": -1.1994343712723832,
              "reference_w": -0.6242497156912642,
              "sequence": "trajectory",
              "t": 78.80000000000001,
              "v": -1.1994343712724043,
              "w": -0.6242497156912303
            },
            {
              "reference_v": -1.1994342380308647,
              "reference_w": -0.6242499910797903,
              "sequence": "trajectory",
              "t": 78.9,
              "v": -1.1994342380309984,
              "w": -0.6242499910797308
            },
            {
              "reference_v": -1.1994340837058797,
              "reference_w": -0.6242502635639602,
              "sequence": "trajectory",
              "t": 79.0,
              "v": -1.1994340837060913,
              "w": -0.6242502635638832
            },
            {
              "reference_v": -1.1994339094936708,
              "reference_w": -0.6242505329989615,
              "sequence": "trajectory",
              "t": 79.10000000000001,
              "v": -1.1994339094938773,
              "w": -0.6242505329988867
            },
            {
              "reference_v": -1.1994337165527584,
              "reference_w": -0.6242507992503031,
              "sequence": "trajectory",
              "t": 79.2,
              "v": -1.1994337165528686,
              "w": -0.6242507992502518
            },
            {
              "reference_v": -1.1994335060045067,
              "reference_w": -0.6242510621934656,
              "sequence": "trajectory",
              "t": 79.30000000000001,
              "v": -1.1994335060045205,
              "w": -0.6242510621934378
            },
            {
              "reference_v": -1.1994332789338529,
              "reference_w": -0.6242513217135224,
              "sequence": "trajectory",
              "t": 79.4,
              "v": -1.1994332789338675,
              "w": -0.6242513217134952
            },
            {
              "reference_v": -1.1994330363901478,
              "reference_w": -0.6242515777047443,
              "sequence": "trajectory",
              "t": 79.5,
              "v": -1.1994330363901644,
              "w": -0.6242515777047174
            },
            {
              "reference_v": -1.1994327793875157,
              "reference_w": -0.6242518300703253,
              "sequence": "trajectory",
              "t": 79.60000000000001,
              "v": -1.1994327793875343,
              "w": -0.6242518300702988
            },
            {
              "reference_v": -1.1994325089056022,
              "reference_w": -0.6242520787220261,
              "sequence": "trajectory",
              "t": 79.7,
              "v": -1.1994325089056224,
              "w": -0.6242520787220001
            },
            {
              "reference_v": -1.1994322258902315,
              "reference_w": -0.6242523235798475,
              "sequence": "trajectory",
              "t": 79.80000000000001,
              "v": -1.1994322258902534,
              "w": -0.6242523235798217
            },
            {
              "reference_v": -1.1994319312540702,
              "reference_w": -0.6242525645717099,
              "sequence": "trajectory",
              "t": 79.9,
              "v": -1.199431931254094,
              "w": -0.6242525645716843
            },
            {
              "reference_v": -1.1994316258772895,
              "reference_w": -0.6242528016331413,
              "sequence": "trajectory",
              "t": 80.0,
              "v": -1.1994316258773143,
              "w": -0.6242528016331161
            }
          ],
          "termination": "fixed_budget_completed"
        },
        "method_ids": [
          "rk4"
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
        "problem_id": "fitzhugh-nagumo",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-models/#fitzhugh-nagumo",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-models/#fitzhugh-nagumo"
        },
        "references": [
          {
            "author": "R. FitzHugh",
            "doi": "10.1016/S0006-3495(61)86902-6",
            "id": "fitzhugh1961",
            "journal": "Biophysical Journal1(6),445–466",
            "review": {
              "en": "Original-paper abstract and bibliography in PubMed checked. Supports the two-variable excitable/refractory reduction; no full HH or measured membrane-voltage reproduction is claimed.",
              "ja": "PubMedの原著抄録・書誌を確認。2変数の興奮・不応期の縮約という役割を参照し、HH全系や実測膜電位の再現とは区別します。"
            },
            "review_level": "official-abstract-and-metadata",
            "title": "Impulses and Physiological States in Theoretical Models of Nerve Membrane",
            "type": "article",
            "url": "https://pubmed.ncbi.nlm.nih.gov/19431309/",
            "year": 1961
          },
          {
            "author": "J. Nagumo, S. Arimoto and S. Yoshizawa",
            "doi": "10.1109/JRPROC.1962.288235",
            "id": "nagumo1962",
            "journal": "Proceedings of the IRE50(10),2061–2070",
            "review": {
              "en": "IEEE publisher abstract, volume, pages and DOI checked. Historical source for reduced excitation and its circuit analogue; no spatial transmission-line or hardware-experiment reproduction is claimed.",
              "ja": "IEEE出版社の抄録・巻号・頁・DOIを確認。縮約した膜興奮と回路の歴史的な原著として参照し、空間的な伝送線路や回路実験を今回再現したとは扱いません。"
            },
            "review_level": "publisher-abstract-and-metadata",
            "title": "An Active Pulse Transmission Line Simulating Nerve Axon",
            "type": "article",
            "url": "https://ieeexplore.ieee.org/abstract/document/4066548",
            "year": 1962
          },
          {
            "author": "The SciPy community",
            "doi": null,
            "id": "scipy-1.14.1-solve-ivp",
            "review": {
              "en": "Official DOP853, dense output, tolerance and success specifications checked. Implementation documentation for the separate numerical reference.",
              "ja": "公式のDOP853、dense_output、許容誤差、successの仕様を確認。独立数値参照の実装資料です。"
            },
            "review_level": "official-api-documentation",
            "title": "SciPy1.14.1 solve_ivp reference",
            "type": "documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html",
            "year": 2024
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-models-2026-11-22",
            "bytes": 539043,
            "file": "atlas-models-2026-11-22.zip",
            "sha256": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/models.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/source-manifest.json",
          "passed_tests": 26,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/test_models.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/verification.json"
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
          "en": "Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.",
          "ja": "2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。"
        },
        "title": {
          "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
          "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/",
        "validation": {
          "en": "Compare separate SciPy DOP853 at rtol=1e-11 and 1e-13 to check reference sensitivity; measure maximum solution error and time order against the tighter reference. Peak time is resolved only on the output grid.",
          "ja": "別実装SciPy DOP853のrtol1e-11と1e-13を比較して参照の感度を確認し、厳しい参照への最大解誤差と時間次数を評価します。ピーク時刻は出力格子上の精度です。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000044",
      "NMA-S-000056",
      "nma-method-rk4"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/8",
        "record_sha256": "d4afb185013f85098e6bb285a8bb0e6884161ee3e13e80764b410b3a4729302e",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-models/#fitzhugh-nagumo",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-models/#fitzhugh-nagumo"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless a=0.7,b=0.8,tau=12.5. Start at resting equilibrium for I=0, apply I=0.8 only during t=10..20 and integrate to t=80. No calibration to physiological physical units.",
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
      "title": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000049"
    },
    "coverage": "Resource metadata for case fitzhugh-nagumo. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000049.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000049-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless a=0.7,b=0.8,tau=12.5. Start at resting equilibrium for I=0, apply I=0.8 only during t=10..20 and integrate to t=80. No calibration to physiological physical units.",
        "keywords": [
          "case",
          "fitzhugh-nagumo",
          "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照",
          "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
          "rk4",
          "NMA-C-000049"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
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
  "id": "NMA-C-000049",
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
    "fitzhugh-nagumo",
    "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照",
    "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
    "rk4",
    "NMA-C-000049"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000049",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000044",
      "target_label": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
      "type": "references"
    },
    {
      "target": "NMA-S-000056",
      "target_label": "MCMC, temperature control and biological models",
      "type": "references"
    },
    {
      "target": "nma-method-rk4",
      "target_label": "Classical RK4",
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

# FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference

Metadata record describing an atlas case resource. Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless a=0.7,b=0.8,tau=12.5. Start at resting equilibrium for I=0, apply I=0.8 only during t=10..20 and integrate to t=80. No calibration to physiological physical units.

## Identity and scope

- Card ID: NMA-C-000049
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/8
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照

2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000044 — FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference
- NMA-S-000056 — MCMC, temperature control and biological models
- nma-method-rk4 — Classical RK4
