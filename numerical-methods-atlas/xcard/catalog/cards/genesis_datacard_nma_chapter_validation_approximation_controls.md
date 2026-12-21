---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Fixed interpolation, spline and Haar controls\". Linked methods: Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets; Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets. Scope of linked resources: Implement the second barycentric formula and a full-coefficient Clenshaw recurrence. Retain the closed weights and finite Chebyshev transform on rounded nodes. Linked equations: Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding. Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Linked references: Runge interpolation: nodes, representation and rounding — references and comparison conditions; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and comparison conditions; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and comparison conditions; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding — references and checks; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and checks; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and checks; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. Scope of linked resources: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation. Linked figures: Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-approximation-controls",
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
      "en": "Fixed interpolation, spline and Haar controls",
      "ja": "補間・スプライン・Haarの固定対照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-approximation-controls. See the original record for evidence and limitations."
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
        "id": "validation-approximation-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "runge-barycentric-clenshaw",
                "method_ids": [
                  "chebyshev"
                ],
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "note": {
                  "en": "Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation.",
                  "ja": "Runge関数と絶対値関数を等間隔・Lobatto型の固定節点で補間し、Clenshaw評価と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "spline-shape-controls",
                "method_ids": [
                  "splines",
                  "pchip"
                ],
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "note": {
                  "en": "Compare C2 continuity and shape preservation on three fixed data sets: a monotone plateau, a cubic and a straight line.",
                  "ja": "平坦部を持つ単調データ・3次式・直線の固定3組で、C2連続性と形状保存を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "haar-mallat-boundary-threshold",
                "method_ids": [
                  "wavelets"
                ],
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "note": {
                  "en": "Apply three-level Haar analysis to short signals of lengths 17 and 32, separating one-sample shifts from odd-length boundary handling.",
                  "ja": "長さ17・32の小信号に3段Haar分解を適用。1標本シフトと奇数長の境界処理を分けて比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "runge-barycentric-clenshaw",
                "id": "polynomial-interpolation",
                "name": {
                  "en": "Polynomial interpolation on stored nodes",
                  "ja": "格納節点の多項式補間"
                },
                "note": {
                  "en": "Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding. Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem.",
                  "ja": "閉形式重みと丸め節点の表現差、補間誤差と演算丸めを分けます。 無次元区間[-1,1]、次数8・16・32、固定2048中点。節点・データ・重みは実際のbinary64値を対象にします。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#polynomial-interpolation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#polynomial-interpolation-ja"
                }
              },
              {
                "context_problem_id": "spline-shape-controls",
                "id": "cubic-spline-pchip",
                "name": {
                  "en": "Cubic splines and shape-preserving interpolation",
                  "ja": "3次スプラインと形状保存補間"
                },
                "note": {
                  "en": "Distinguish C2 interpolation with endpoint conditions from monotone piecewise Hermite interpolation. Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input.",
                  "ja": "端点条件を持つC2補間と単調な区分Hermite補間を区別します。 実binary64の節点と値を使用。自然条件は両端2階微分ゼロ、clamped条件は入力端点1階微分です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#cubic-spline-pchip-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#cubic-spline-pchip-ja"
                }
              },
              {
                "context_problem_id": "haar-mallat-boundary-threshold",
                "id": "discrete-haar-transform",
                "name": {
                  "en": "Discrete Haar transforms of finite signals",
                  "ja": "有限長信号の離散Haar変換"
                },
                "note": {
                  "en": "A finite map including odd-length padding and cropping; global orthogonality is not assumed for redundant extensions. At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients.",
                  "ja": "奇数長の追加標本と切戻しを含む有限写像です。冗長拡張全体の直交性は仮定しません。 奇数長の各段で周期型は先頭、対称型は末尾を1点追加し、再構成時に切り戻します。詳細係数のみ閾値0.2を使用。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#discrete-haar-transform-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#discrete-haar-transform-ja"
                }
              },
              {
                "id": "polynomial-interpolation",
                "name": {
                  "en": "Polynomial interpolation on stored nodes",
                  "ja": "格納節点の多項式補間"
                },
                "note": {
                  "en": "Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.",
                  "ja": "閉形式重みと丸め節点の表現差、補間誤差と演算丸めを分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#polynomial-interpolation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#polynomial-interpolation-ja"
                }
              },
              {
                "id": "cubic-spline-pchip",
                "name": {
                  "en": "Cubic splines and shape-preserving interpolation",
                  "ja": "3次スプラインと形状保存補間"
                },
                "note": {
                  "en": "Distinguish C2 interpolation with endpoint conditions from monotone piecewise Hermite interpolation.",
                  "ja": "端点条件を持つC2補間と単調な区分Hermite補間を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#cubic-spline-pchip-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#cubic-spline-pchip-ja"
                }
              },
              {
                "id": "discrete-haar-transform",
                "name": {
                  "en": "Discrete Haar transforms of finite signals",
                  "ja": "有限長信号の離散Haar変換"
                },
                "note": {
                  "en": "A finite map including odd-length padding and cropping; global orthogonality is not assumed for redundant extensions.",
                  "ja": "奇数長の追加標本と切戻しを含む有限写像です。冗長拡張全体の直交性は仮定しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#discrete-haar-transform-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#discrete-haar-transform-ja"
                }
              },
              {
                "id": "formulation-runge-barycentric-clenshaw",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Implement the second barycentric formula and a full-coefficient Clenshaw recurrence. Retain the closed weights and finite Chebyshev transform on rounded nodes.",
                  "ja": "第2重心公式と全係数Clenshaw漸化式を自作。丸め済み節点上の閉形式重みと有限Chebyshev変換をそのまま保存します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=en#runge-barycentric-clenshaw-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=ja#runge-barycentric-clenshaw-ja-algorithm"
                }
              },
              {
                "id": "formulation-spline-shape-controls",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Solve a cubic B-spline collocation system and evaluate it with de Boor recursion. A separate path implements PCHIP harmonic slopes, endpoint limiting and Hermite evaluation.",
                  "ja": "3次Bスプラインの配置行列を解きde Boor評価。別経路でPCHIPの調和平均・端点制限とHermite評価を実装します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=en#spline-shape-controls-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=ja#spline-shape-controls-ja-algorithm"
                }
              },
              {
                "id": "formulation-haar-mallat-boundary-threshold",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Implement pair-sum and pair-difference filters, downsampling and inverse pyramids. Reconstruct with no threshold, hard thresholding and soft thresholding from the same analysis coefficients.",
                  "ja": "和差フィルタ・間引き・逆ピラミッドを自作。閾値なし・hard・softの3条件を同じ解析係数から再構成します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=en#haar-mallat-boundary-threshold-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=ja#haar-mallat-boundary-threshold-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "runge-barycentric-clenshaw",
                "image": {
                  "caption": {
                    "en": "Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation. Drawn from saved arrays.",
                    "ja": "Runge関数と絶対値関数を等間隔・Lobatto型の固定節点で補間し、Clenshaw評価と比較します。 保存配列から作図。"
                  },
                  "height": 389,
                  "sha256": "36e92c10fcf30cc84d6982b52d2ee72e4ddacabd445527b180d06836d33aa7f7",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw-preview.png",
                  "width": 1045
                },
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=ja"
                }
              },
              {
                "id": "spline-shape-controls",
                "image": {
                  "caption": {
                    "en": "Compare C2 continuity and shape preservation on three fixed data sets: a monotone plateau, a cubic and a straight line. Drawn from saved arrays.",
                    "ja": "平坦部を持つ単調データ・3次式・直線の固定3組で、C2連続性と形状保存を比較します。 保存配列から作図。"
                  },
                  "height": 389,
                  "sha256": "f82de2009b363a8e1a42e118714084f4b920f050393c066c75f996c38299f1c5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls-preview.png",
                  "width": 1045
                },
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=ja"
                }
              },
              {
                "id": "haar-mallat-boundary-threshold",
                "image": {
                  "caption": {
                    "en": "Apply three-level Haar analysis to short signals of lengths 17 and 32, separating one-sample shifts from odd-length boundary handling. Drawn from saved arrays. Sample indices are not physical spatial coordinates. This is a finite-signal map with declared boundary handling.",
                    "ja": "長さ17・32の小信号に3段Haar分解を適用。1標本シフトと奇数長の境界処理を分けて比較します。 保存配列から作図。 標本添字は物理空間の座標ではありません。境界処理を含む有限長信号の写像です。"
                  },
                  "height": 389,
                  "sha256": "957809b32f1acfa3d3289eeb24e0e28fbdec9dd4df5f783f28c2bdbbf10498f3",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold-preview.png",
                  "width": 1045
                },
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=ja"
                }
              },
              {
                "id": "runge-barycentric-clenshaw",
                "image": {
                  "caption": {
                    "en": "Runge interpolation: nodes, representation and rounding: saved validation figure for this execution.",
                    "ja": "節点・表現・丸めを分けるRunge補間：この実行例の保存済み検証図。"
                  },
                  "height": 653,
                  "kind": "case-validation",
                  "sha256": "8cf8b9c5946bbec3a3c4cef110ff3bed1c5ddc9edf77c94b6a454129e2c536fb",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png",
                  "width": 1723
                },
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "runge-barycentric-clenshaw",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png"
                }
              },
              {
                "id": "spline-shape-controls",
                "image": {
                  "caption": {
                    "en": "Natural and clamped splines versus PCHIP: saved validation figure for this execution.",
                    "ja": "自然・端点微分指定スプラインとPCHIP：この実行例の保存済み検証図。"
                  },
                  "height": 653,
                  "kind": "case-validation",
                  "sha256": "c0ebf146b8708eccd7174ee553417c6224f36c03a97ed6e8a09efe7a894e6a52",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png",
                  "width": 1723
                },
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "spline-shape-controls",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png"
                }
              },
              {
                "id": "haar-mallat-boundary-threshold",
                "image": {
                  "caption": {
                    "en": "Haar multiresolution: boundaries, shifts and thresholds: saved validation figure for this execution.",
                    "ja": "Haar多重解像度の境界・シフト・閾値：この実行例の保存済み検証図。"
                  },
                  "height": 653,
                  "kind": "case-validation",
                  "sha256": "8515541cb6ae0fb774e093238e0b21983b29749053db2776e45f17dbc7108f51",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png",
                  "width": 1723
                },
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "haar-mallat-boundary-threshold",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "runge-barycentric-clenshaw",
                "id": "chebyshev",
                "name": {
                  "en": "Chebyshev approximation",
                  "ja": "Chebyshev近似"
                },
                "note": {
                  "en": "Implement the second barycentric formula and a full-coefficient Clenshaw recurrence. Retain the closed weights and finite Chebyshev transform on rounded nodes.",
                  "ja": "第2重心公式と全係数Clenshaw漸化式を自作。丸め済み節点上の閉形式重みと有限Chebyshev変換をそのまま保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/chebyshev/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/chebyshev/?lang=ja"
                }
              },
              {
                "context_problem_id": "spline-shape-controls",
                "id": "splines",
                "name": {
                  "en": "Spline interpolation",
                  "ja": "スプライン補間"
                },
                "note": {
                  "en": "Solve a cubic B-spline collocation system and evaluate it with de Boor recursion. A separate path implements PCHIP harmonic slopes, endpoint limiting and Hermite evaluation.",
                  "ja": "3次Bスプラインの配置行列を解きde Boor評価。別経路でPCHIPの調和平均・端点制限とHermite評価を実装します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/splines/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/splines/?lang=ja"
                }
              },
              {
                "context_problem_id": "spline-shape-controls",
                "id": "pchip",
                "name": {
                  "en": "PCHIP monotone cubic Hermite interpolation",
                  "ja": "PCHIP単調3次Hermite補間"
                },
                "note": {
                  "en": "Solve a cubic B-spline collocation system and evaluate it with de Boor recursion. A separate path implements PCHIP harmonic slopes, endpoint limiting and Hermite evaluation.",
                  "ja": "3次Bスプラインの配置行列を解きde Boor評価。別経路でPCHIPの調和平均・端点制限とHermite評価を実装します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pchip/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pchip/?lang=ja"
                }
              },
              {
                "context_problem_id": "haar-mallat-boundary-threshold",
                "id": "wavelets",
                "name": {
                  "en": "Wavelets",
                  "ja": "ウェーブレット"
                },
                "note": {
                  "en": "Implement pair-sum and pair-difference filters, downsampling and inverse pyramids. Reconstruct with no threshold, hard thresholding and soft thresholding from the same analysis coefficients.",
                  "ja": "和差フィルタ・間引き・逆ピラミッドを自作。閾値なし・hard・softの3条件を同じ解析係数から再構成します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/wavelets/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/wavelets/?lang=ja"
                }
              },
              {
                "id": "chebyshev",
                "name": {
                  "en": "Chebyshev approximation",
                  "ja": "Chebyshev近似"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/chebyshev/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/chebyshev/?lang=ja"
                }
              },
              {
                "id": "splines",
                "name": {
                  "en": "Spline interpolation",
                  "ja": "スプライン補間"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/splines/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/splines/?lang=ja"
                }
              },
              {
                "id": "pchip",
                "name": {
                  "en": "PCHIP monotone cubic Hermite interpolation",
                  "ja": "PCHIP単調3次Hermite補間"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pchip/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pchip/?lang=ja"
                }
              },
              {
                "id": "wavelets",
                "name": {
                  "en": "Wavelets",
                  "ja": "ウェーブレット"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/wavelets/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/wavelets/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-runge-barycentric-clenshaw",
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding — references and comparison conditions",
                  "ja": "節点・表現・丸めを分けるRunge補間：参照・比較条件"
                },
                "note": {
                  "en": "Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends.",
                  "ja": "格納値の補間多項式P、閉重み有理式R、格納係数級数C、目標関数fを区別。17点の正確な有理参照・演算別誤差上界・節点一致・固定Runge傾向を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "runge-barycentric-clenshaw",
                "id": "runge-barycentric-clenshaw",
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "note": {
                  "en": "Analytic reference Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
                  "ja": "解析解 無次元区間[-1,1]、次数8・16・32、固定2048中点。節点・データ・重みは実際のbinary64値を対象にします。 標本最大誤差は連続一様ノルムの証明ではありません。丸め節点の閉重み・離散直交性は厳密と見なしません。任意次数・任意点の安定性は保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-runge-barycentric-clenshaw-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-runge-barycentric-clenshaw-ja"
                }
              },
              {
                "id": "problem-spline-shape-controls",
                "name": {
                  "en": "Natural and clamped splines versus PCHIP — references and comparison conditions",
                  "ja": "自然・端点微分指定スプラインとPCHIP：参照・比較条件"
                },
                "note": {
                  "en": "Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data.",
                  "ja": "正確な有理2階微分系・有理PCHIP・SciPy 1.14.1を照合。端点15記録は16スカラー出力・13異なる入力。平坦部の負値は実binary64をFraction化した独立式で示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "spline-shape-controls",
                "id": "spline-shape-controls",
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "note": {
                  "en": "Analytic reference Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
                  "ja": "解析解 実binary64の節点と値を使用。自然条件は両端2階微分ゼロ、clamped条件は入力端点1階微分です。 PCHIPは通常C1でありC2とは限りません。一般データの最良近似・外挿・ノイズ平滑化は対象外。SciPyは原著完全閲読の代用ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-spline-shape-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-spline-shape-controls-ja"
                }
              },
              {
                "id": "problem-haar-mallat-boundary-threshold",
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds — references and comparison conditions",
                  "ja": "Haar多重解像度の境界・シフト・閾値：参照・比較条件"
                },
                "note": {
                  "en": "Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17.",
                  "ja": "12解析・36再構成。独立行列・Fraction/Decimal係数、完全再構成、二乗L2誤差を照合。長さ32のみ直交誤差恒等式を要求し、17点では追加エネルギーを段別保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "haar-mallat-boundary-threshold",
                "id": "haar-mallat-boundary-threshold",
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "note": {
                  "en": "Analytic reference At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
                  "ja": "解析解 奇数長の各段で周期型は先頭、対称型は末尾を1点追加し、再構成時に切り戻します。詳細係数のみ閾値0.2を使用。 Haarに限定し長いフィルタや画像圧縮は対象外。一般の対称拡張に正規直交性を仮定しません。シフト不変性は要求せず、シフト別差を保存します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-haar-mallat-boundary-threshold-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-haar-mallat-boundary-threshold-ja"
                }
              },
              {
                "id": "runge-barycentric-clenshaw",
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "note": {
                  "en": "Analytic reference Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem.",
                  "ja": "解析解 無次元区間[-1,1]、次数8・16・32、固定2048中点。節点・データ・重みは実際のbinary64値を対象にします。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-runge-barycentric-clenshaw-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-runge-barycentric-clenshaw-ja"
                }
              },
              {
                "id": "spline-shape-controls",
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "note": {
                  "en": "Analytic reference Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input.",
                  "ja": "解析解 実binary64の節点と値を使用。自然条件は両端2階微分ゼロ、clamped条件は入力端点1階微分です。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-spline-shape-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-spline-shape-controls-ja"
                }
              },
              {
                "id": "haar-mallat-boundary-threshold",
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "note": {
                  "en": "Analytic reference At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients.",
                  "ja": "解析解 奇数長の各段で周期型は先頭、対称型は末尾を1点追加し、再構成時に切り戻します。詳細係数のみ閾値0.2を使用。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-haar-mallat-boundary-threshold-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-haar-mallat-boundary-threshold-ja"
                }
              },
              {
                "id": "validation-runge-barycentric-clenshaw",
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding — references and checks",
                  "ja": "節点・表現・丸めを分けるRunge補間：参照・検証"
                },
                "note": {
                  "en": "Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends.",
                  "ja": "格納値の補間多項式P、閉重み有理式R、格納係数級数C、目標関数fを区別。17点の正確な有理参照・演算別誤差上界・節点一致・固定Runge傾向を照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=en#runge-barycentric-clenshaw-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=ja#runge-barycentric-clenshaw-ja-validation"
                }
              },
              {
                "context_execution_id": "runge-barycentric-clenshaw",
                "id": "runge-barycentric-clenshaw",
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "note": {
                  "en": "Analytic reference Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
                  "ja": "解析解 無次元区間[-1,1]、次数8・16・32、固定2048中点。節点・データ・重みは実際のbinary64値を対象にします。 標本最大誤差は連続一様ノルムの証明ではありません。丸め節点の閉重み・離散直交性は厳密と見なしません。任意次数・任意点の安定性は保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-runge-barycentric-clenshaw-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-runge-barycentric-clenshaw-ja"
                }
              },
              {
                "id": "validation-spline-shape-controls",
                "name": {
                  "en": "Natural and clamped splines versus PCHIP — references and checks",
                  "ja": "自然・端点微分指定スプラインとPCHIP：参照・検証"
                },
                "note": {
                  "en": "Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data.",
                  "ja": "正確な有理2階微分系・有理PCHIP・SciPy 1.14.1を照合。端点15記録は16スカラー出力・13異なる入力。平坦部の負値は実binary64をFraction化した独立式で示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=en#spline-shape-controls-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=ja#spline-shape-controls-ja-validation"
                }
              },
              {
                "context_execution_id": "spline-shape-controls",
                "id": "spline-shape-controls",
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "note": {
                  "en": "Analytic reference Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
                  "ja": "解析解 実binary64の節点と値を使用。自然条件は両端2階微分ゼロ、clamped条件は入力端点1階微分です。 PCHIPは通常C1でありC2とは限りません。一般データの最良近似・外挿・ノイズ平滑化は対象外。SciPyは原著完全閲読の代用ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-spline-shape-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-spline-shape-controls-ja"
                }
              },
              {
                "id": "validation-haar-mallat-boundary-threshold",
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds — references and checks",
                  "ja": "Haar多重解像度の境界・シフト・閾値：参照・検証"
                },
                "note": {
                  "en": "Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17.",
                  "ja": "12解析・36再構成。独立行列・Fraction/Decimal係数、完全再構成、二乗L2誤差を照合。長さ32のみ直交誤差恒等式を要求し、17点では追加エネルギーを段別保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=en#haar-mallat-boundary-threshold-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=ja#haar-mallat-boundary-threshold-ja-validation"
                }
              },
              {
                "context_execution_id": "haar-mallat-boundary-threshold",
                "id": "haar-mallat-boundary-threshold",
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "note": {
                  "en": "Analytic reference At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
                  "ja": "解析解 奇数長の各段で周期型は先頭、対称型は末尾を1点追加し、再構成時に切り戻します。詳細係数のみ閾値0.2を使用。 Haarに限定し長いフィルタや画像圧縮は対象外。一般の対称拡張に正規直交性を仮定しません。シフト不変性は要求せず、シフト別差を保存します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-haar-mallat-boundary-threshold-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-haar-mallat-boundary-threshold-ja"
                }
              }
            ]
          },
          "id": "validation-approximation-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Small fixed examples separate nodes, representation and rounding; C2 continuity and shape preservation; and boundary extension and shifts.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 節点・表現・丸め、C2連続性と形状保存、境界拡張とシフトをそれぞれ分けた小さな固定例です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-approximation-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-approximation-controls/"
        },
        "title": {
          "en": "Fixed interpolation, spline and Haar controls",
          "ja": "補間・スプライン・Haarの固定対照"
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
        "pointer": "/chapters/validation-approximation-controls",
        "record_sha256": "e7e81563c6b6e04d293a94c51e2ac84f7005e43e9b3fd04d3816999444514873",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-approximation-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-approximation-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Fixed interpolation, spline and Haar controls\". Linked methods: Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets; Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets. Scope of linked resources: Implement the second barycentric formula and a full-coefficient Clenshaw recurrence. Retain the closed weights and finite Chebyshev transform on rounded nodes. Linked equations: Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding. Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Linked references: Runge interpolation: nodes, representation and rounding — references and comparison conditions; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and comparison conditions; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and comparison conditions; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding — references and checks; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and checks; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and checks; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. Scope of linked resources: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation. Linked figures: Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Fixed interpolation, spline and Haar controls",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-approximation-controls"
    },
    "coverage": "Resource metadata for chapter validation-approximation-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_approximation_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-approximation-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Fixed interpolation, spline and Haar controls\". Linked methods: Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets; Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets. Scope of linked resources: Implement the second barycentric formula and a full-coefficient Clenshaw recurrence. Retain the closed weights and finite Chebyshev transform on rounded nodes. Linked equations: Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding. Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Linked references: Runge interpolation: nodes, representation and rounding — references and comparison conditions; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and comparison conditions; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and comparison conditions; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding — references and checks; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and checks; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and checks; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. Scope of linked resources: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation. Linked figures: Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-approximation-controls",
          "補間・スプライン・Haarの固定対照",
          "Fixed interpolation, spline and Haar controls",
          "nma-chapter-validation-approximation-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Fixed interpolation, spline and Haar controls",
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
  "id": "nma-chapter-validation-approximation-controls",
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
    "validation-approximation-controls",
    "補間・スプライン・Haarの固定対照",
    "Fixed interpolation, spline and Haar controls",
    "nma-chapter-validation-approximation-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Fixed interpolation, spline and Haar controls",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-approximation-controls",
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

# Fixed interpolation, spline and Haar controls

NaN metadata entry for the chapter "Fixed interpolation, spline and Haar controls". Linked methods: Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets; Chebyshev approximation; Spline interpolation; PCHIP monotone cubic Hermite interpolation; Wavelets. Scope of linked resources: Implement the second barycentric formula and a full-coefficient Clenshaw recurrence. Retain the closed weights and finite Chebyshev transform on rounded nodes. Linked equations: Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; Polynomial interpolation on stored nodes; Cubic splines and shape-preserving interpolation; Discrete Haar transforms of finite signals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding. Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Linked references: Runge interpolation: nodes, representation and rounding — references and comparison conditions; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and comparison conditions; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and comparison conditions; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding — references and checks; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP — references and checks; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds — references and checks; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. Scope of linked resources: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation. Linked figures: Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds; Runge interpolation: nodes, representation and rounding; Natural and clamped splines versus PCHIP; Haar multiresolution: boundaries, shifts and thresholds. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-approximation-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-approximation-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

補間・スプライン・Haarの固定対照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
