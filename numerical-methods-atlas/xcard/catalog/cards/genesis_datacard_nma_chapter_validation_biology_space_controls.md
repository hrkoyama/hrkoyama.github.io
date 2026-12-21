---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Biological reaction–diffusion: two-dimensional and boundary controls\". Linked methods: SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting; Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting. Scope of linked resources: Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE. Linked equations: Fisher–KPP invasion front; Schnakenberg reaction–diffusion; Keller–Segel chemotaxis; Forced advective Keller–Segel manufactured problem; Forced advective Keller–Segel manufactured problem; This execution’s formulation and conditions; Fisher–KPP invasion front; This execution’s formulation and conditions; Schnakenberg reaction–diffusion; This execution’s formulation and conditions; Keller–Segel chemotaxis. Scope of linked resources: Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Linked references: Fisher–KPP: a special-speed exact front — references and comparison conditions; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and comparison conditions; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and comparison conditions; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front — references and checks; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and checks; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and checks; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. Scope of linked resources: Separate profile, phase, grid, time and finite-boundary errors. Linked figures: Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-biology-space-controls",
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
      "en": "Biological reaction–diffusion: two-dimensional and boundary controls",
      "ja": "生物反応拡散の2次元・境界検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-biology-space-controls. See the original record for evidence and limitations."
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
        "id": "validation-biology-space-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "fisher-kpp-special-front",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Separate profile, phase, grid, time and finite-boundary errors.",
                  "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "schnakenberg-2d-boundary-modes",
                "method_ids": [
                  "crank-nicolson",
                  "strang-splitting",
                  "rk45"
                ],
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.",
                  "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "keller-segel-forced-flux",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.",
                  "ja": "滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "fisher-kpp-special-front",
                "id": "bio-fisher-kpp",
                "name": {
                  "en": "Fisher–KPP invasion front",
                  "ja": "Fisher–KPP侵入前線"
                },
                "note": {
                  "en": "Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24.",
                  "ja": "拡散と増殖を結ぶ侵入前線。表示は規格化した代表形で、波の速度と境界条件は解説先へ。 全モデル族の実装ではありません。今回の固定例：Fisher–KPP：特殊波速の厳密前線 D=r=1、T=1。Ablowitz–Zeppetella型の特殊波速5/√6、L=12の空間・時間系列、定数端点L=6/12/24の境界比較を固定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-fisher-kpp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-fisher-kpp-ja"
                }
              },
              {
                "context_problem_id": "schnakenberg-2d-boundary-modes",
                "id": "bio-schnakenberg",
                "name": {
                  "en": "Schnakenberg reaction–diffusion",
                  "ja": "Schnakenberg反応拡散"
                },
                "note": {
                  "en": "A simple autocatalytic kinetic law extended in space, useful for reproducible Turing-onset tests. A mathematical chemical pattern model; matching a visual biological pattern does not calibrate it to a tissue. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. The earlier 1D case alone makes no general pattern-selection, biological-calibration or fluid-coupling claim. Not implementation of the entire model family. Fixed cases: Schnakenberg:2D boundaries and initial modes On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions.",
                  "ja": "自己触媒反応の空間拡張。反応平衡と分散関係から模様の発生を検証するための数理モデルです。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。この旧1次元例だけから一般の模様選択、生物実験への較正、流体連成へ広げません。 全モデル族の実装ではありません。今回の固定例：Schnakenberg：2D境界と初期モード [0,2π]²、T=2、a=0.1,b=0.9,Du=0.01,Dv=1。平衡(1,0.9)のまわりで3初期値と12/24/48セル、一定の非周期境界を使います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-schnakenberg-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-schnakenberg-ja"
                }
              },
              {
                "context_problem_id": "keller-segel-forced-flux",
                "id": "bio-keller-segel",
                "name": {
                  "en": "Keller–Segel chemotaxis",
                  "ja": "Keller–Segel走化性"
                },
                "note": {
                  "en": "Cell density n drifts up a chemoattractant gradient; τc=0 gives an elliptic chemical subproblem. This is a common two-field reduction of a more detailed original formulation. Blowup thresholds depend on dimension, domain, boundary and chemical dynamics. Not implementation of the entire model family. Fixed cases: Keller–Segel: a manufactured coupled-flux solution On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection.",
                  "ja": "細胞密度が化学物質の勾配に応答する2場の代表的な縮約系。次元・境界・化学場の動態が重要です。 全モデル族の実装ではありません。今回の固定例：Keller–Segel：連成流束の製造解 単位正方形、T=0.25。n=1+0.1e⁻ᵗcosπx cosπy、c=1+0.05e⁻²ᵗcosπx cos2πyに合う強制項と接線方向の発散ゼロ移流を与えます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-keller-segel-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-keller-segel-ja"
                }
              },
              {
                "context_problem_id": "keller-segel-forced-flux",
                "id": "forced-keller-segel-model",
                "name": {
                  "en": "Forced advective Keller–Segel manufactured problem",
                  "ja": "外力・移流付きKeller–Segel製造問題"
                },
                "note": {
                  "en": "This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity. On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection.",
                  "ja": "著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。 単位正方形、T=0.25。n=1+0.1e⁻ᵗcosπx cosπy、c=1+0.05e⁻²ᵗcosπx cos2πyに合う強制項と接線方向の発散ゼロ移流を与えます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#forced-keller-segel-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#forced-keller-segel-model-ja"
                }
              },
              {
                "id": "forced-keller-segel-model",
                "name": {
                  "en": "Forced advective Keller–Segel manufactured problem",
                  "ja": "外力・移流付きKeller–Segel製造問題"
                },
                "note": {
                  "en": "This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                  "ja": "著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#forced-keller-segel-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#forced-keller-segel-model-ja"
                }
              },
              {
                "id": "formulation-fisher-kpp-special-front",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE.",
                  "ja": "2次中心差分とSSPRK3で計算し、厳密Dirichlet値を各段の時刻で与えます。時間誤差は同じ95未知数の半離散ODE参照と比較します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en#fisher-kpp-special-front-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja#fisher-kpp-special-front-ja-algorithm"
                }
              },
              {
                "id": "bio-fisher-kpp",
                "name": {
                  "en": "Fisher–KPP invasion front",
                  "ja": "Fisher–KPP侵入前線"
                },
                "note": {
                  "en": "Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front",
                  "ja": "拡散と増殖を結ぶ侵入前線。表示は規格化した代表形で、波の速度と境界条件は解説先へ。 全モデル族の実装ではありません。今回の固定例：Fisher–KPP：特殊波速の厳密前線"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-fisher-kpp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-fisher-kpp-ja"
                }
              },
              {
                "id": "formulation-schnakenberg-2d-boundary-modes",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Strang-split cell-averageCN diffusion and local implicit-midpoint reactions. Independent orthonormal sine/cosine Galerkin references retain four K12/18,Q96/192,tolerance rows for every initial condition. The original Dirichlet K12/18 reference failed its first relative qualification. Preserve that failure and add four D-only K24/32,Q128/192 reference actions.",
                  "ja": "セル平均のCN拡散と局所陰的中点反応をStrang分割します。独立参照は正規直交sin/cos Galerkin、K12/18,Q96/192と2許容誤差の4列を全初期値で残します。 元のDirichlet K12/18参照は初回の相対資格基準を満たさなかったため、失敗を残し、D境界だけK24/32・Q128/192の4参照を追加します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en#schnakenberg-2d-boundary-modes-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja#schnakenberg-2d-boundary-modes-ja-algorithm"
                }
              },
              {
                "id": "bio-schnakenberg",
                "name": {
                  "en": "Schnakenberg reaction–diffusion",
                  "ja": "Schnakenberg反応拡散"
                },
                "note": {
                  "en": "A simple autocatalytic kinetic law extended in space, useful for reproducible Turing-onset tests. A mathematical chemical pattern model; matching a visual biological pattern does not calibrate it to a tissue. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. The earlier 1D case alone makes no general pattern-selection, biological-calibration or fluid-coupling claim. Not implementation of the entire model family. Fixed cases: Schnakenberg:2D boundaries and initial modes",
                  "ja": "自己触媒反応の空間拡張。反応平衡と分散関係から模様の発生を検証するための数理モデルです。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。この旧1次元例だけから一般の模様選択、生物実験への較正、流体連成へ広げません。 全モデル族の実装ではありません。今回の固定例：Schnakenberg：2D境界と初期モード"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-schnakenberg-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-schnakenberg-ja"
                }
              },
              {
                "id": "formulation-keller-segel-forced-flux",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use cell-average centered face fluxes and SSPRK3 with n,c and forcing at the same stage. Check expanded trigonometric integrals against independent unexpanded integrals and scalar face-loop references.",
                  "ja": "セル平均の中心面流束とSSPRK3を使い、n/c/強制項を同じ段に揃えます。展開した三角多項式の積分を、別の未展開積分とスカラー面ループ参照で確認します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en#keller-segel-forced-flux-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja#keller-segel-forced-flux-ja-algorithm"
                }
              },
              {
                "id": "bio-keller-segel",
                "name": {
                  "en": "Keller–Segel chemotaxis",
                  "ja": "Keller–Segel走化性"
                },
                "note": {
                  "en": "Cell density n drifts up a chemoattractant gradient; τc=0 gives an elliptic chemical subproblem. This is a common two-field reduction of a more detailed original formulation. Blowup thresholds depend on dimension, domain, boundary and chemical dynamics. Not implementation of the entire model family. Fixed cases: Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "細胞密度が化学物質の勾配に応答する2場の代表的な縮約系。次元・境界・化学場の動態が重要です。 全モデル族の実装ではありません。今回の固定例：Keller–Segel：連成流束の製造解"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-keller-segel-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-keller-segel-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "fisher-kpp-special-front",
                "image": {
                  "caption": {
                    "en": "Separate profile, phase, grid, time and finite-boundary errors. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
                    "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。 特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
                  },
                  "height": 667,
                  "sha256": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png",
                  "width": 1624
                },
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=ja"
                }
              },
              {
                "id": "schnakenberg-2d-boundary-modes",
                "image": {
                  "caption": {
                    "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds.",
                    "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。 短時間の小振幅・固定初期値です。一般的な模様選択、成長後の成熟パターン、原著図の再現は主張しません。有限の参照差を連続体誤差の厳密上界と呼びません。"
                  },
                  "height": 623,
                  "sha256": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png",
                  "width": 1827
                },
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=ja"
                }
              },
              {
                "id": "keller-segel-forced-flux",
                "image": {
                  "caption": {
                    "en": "Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                    "ja": "滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。 著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
                  },
                  "height": 623,
                  "sha256": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png",
                  "width": 1827
                },
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=ja"
                }
              },
              {
                "id": "fisher-kpp-special-front",
                "image": {
                  "caption": {
                    "en": "Fisher–KPP: a special-speed exact front: saved validation figure for this execution.",
                    "ja": "Fisher–KPP：特殊波速の厳密前線：この実行例の保存済み検証図。"
                  },
                  "height": 667,
                  "kind": "case-validation",
                  "sha256": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png",
                  "width": 1624
                },
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "fisher-kpp-special-front",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png"
                }
              },
              {
                "id": "schnakenberg-2d-boundary-modes",
                "image": {
                  "caption": {
                    "en": "Schnakenberg:2D boundaries and initial modes: saved validation figure for this execution.",
                    "ja": "Schnakenberg：2D境界と初期モード：この実行例の保存済み検証図。"
                  },
                  "height": 623,
                  "kind": "case-validation",
                  "sha256": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png",
                  "width": 1827
                },
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "schnakenberg-2d-boundary-modes",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png"
                }
              },
              {
                "id": "keller-segel-forced-flux",
                "image": {
                  "caption": {
                    "en": "Keller–Segel: a manufactured coupled-flux solution: saved validation figure for this execution.",
                    "ja": "Keller–Segel：連成流束の製造解：この実行例の保存済み検証図。"
                  },
                  "height": 623,
                  "kind": "case-validation",
                  "sha256": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png",
                  "width": 1827
                },
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "keller-segel-forced-flux",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "fisher-kpp-special-front",
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "note": {
                  "en": "Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE.",
                  "ja": "2次中心差分とSSPRK3で計算し、厳密Dirichlet値を各段の時刻で与えます。時間誤差は同じ95未知数の半離散ODE参照と比較します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "context_problem_id": "fisher-kpp-special-front",
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "note": {
                  "en": "Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE.",
                  "ja": "2次中心差分とSSPRK3で計算し、厳密Dirichlet値を各段の時刻で与えます。時間誤差は同じ95未知数の半離散ODE参照と比較します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "context_problem_id": "schnakenberg-2d-boundary-modes",
                "id": "crank-nicolson",
                "name": {
                  "en": "Crank–Nicolson",
                  "ja": "Crank–Nicolson法"
                },
                "note": {
                  "en": "Strang-split cell-averageCN diffusion and local implicit-midpoint reactions. Independent orthonormal sine/cosine Galerkin references retain four K12/18,Q96/192,tolerance rows for every initial condition. The original Dirichlet K12/18 reference failed its first relative qualification. Preserve that failure and add four D-only K24/32,Q128/192 reference actions.",
                  "ja": "セル平均のCN拡散と局所陰的中点反応をStrang分割します。独立参照は正規直交sin/cos Galerkin、K12/18,Q96/192と2許容誤差の4列を全初期値で残します。 元のDirichlet K12/18参照は初回の相対資格基準を満たさなかったため、失敗を残し、D境界だけK24/32・Q128/192の4参照を追加します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=ja"
                }
              },
              {
                "context_problem_id": "schnakenberg-2d-boundary-modes",
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "note": {
                  "en": "Strang-split cell-averageCN diffusion and local implicit-midpoint reactions. Independent orthonormal sine/cosine Galerkin references retain four K12/18,Q96/192,tolerance rows for every initial condition. The original Dirichlet K12/18 reference failed its first relative qualification. Preserve that failure and add four D-only K24/32,Q128/192 reference actions.",
                  "ja": "セル平均のCN拡散と局所陰的中点反応をStrang分割します。独立参照は正規直交sin/cos Galerkin、K12/18,Q96/192と2許容誤差の4列を全初期値で残します。 元のDirichlet K12/18参照は初回の相対資格基準を満たさなかったため、失敗を残し、D境界だけK24/32・Q128/192の4参照を追加します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              },
              {
                "context_problem_id": "schnakenberg-2d-boundary-modes",
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "note": {
                  "en": "Strang-split cell-averageCN diffusion and local implicit-midpoint reactions. Independent orthonormal sine/cosine Galerkin references retain four K12/18,Q96/192,tolerance rows for every initial condition. The original Dirichlet K12/18 reference failed its first relative qualification. Preserve that failure and add four D-only K24/32,Q128/192 reference actions.",
                  "ja": "セル平均のCN拡散と局所陰的中点反応をStrang分割します。独立参照は正規直交sin/cos Galerkin、K12/18,Q96/192と2許容誤差の4列を全初期値で残します。 元のDirichlet K12/18参照は初回の相対資格基準を満たさなかったため、失敗を残し、D境界だけK24/32・Q128/192の4参照を追加します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "context_problem_id": "keller-segel-forced-flux",
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "note": {
                  "en": "Use cell-average centered face fluxes and SSPRK3 with n,c and forcing at the same stage. Check expanded trigonometric integrals against independent unexpanded integrals and scalar face-loop references.",
                  "ja": "セル平均の中心面流束とSSPRK3を使い、n/c/強制項を同じ段に揃えます。展開した三角多項式の積分を、別の未展開積分とスカラー面ループ参照で確認します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "context_problem_id": "keller-segel-forced-flux",
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "note": {
                  "en": "Use cell-average centered face fluxes and SSPRK3 with n,c and forcing at the same stage. Check expanded trigonometric integrals against independent unexpanded integrals and scalar face-loop references.",
                  "ja": "セル平均の中心面流束とSSPRK3を使い、n/c/強制項を同じ段に揃えます。展開した三角多項式の積分を、別の未展開積分とスカラー面ループ参照で確認します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "id": "crank-nicolson",
                "name": {
                  "en": "Crank–Nicolson",
                  "ja": "Crank–Nicolson法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=ja"
                }
              },
              {
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-fisher-kpp-special-front",
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front — references and comparison conditions",
                  "ja": "Fisher–KPP：特殊波速の厳密前線：参照・比較条件"
                },
                "note": {
                  "en": "Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin.",
                  "ja": "厳密波形と1/4等値線、同一格子の時間収束、全域と中央領域の境界誤差を別保存します。実数算術の離散障壁と、実測した浮動小数点の余裕を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "fisher-kpp-special-front",
                "id": "fisher-kpp-special-front",
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Analytic reference Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
                  "ja": "解析解 D=r=1、T=1、特殊速度5/√6を固定。L=12で空間・時間系列を調べ、L=6/12/24で定数端点の境界系列を比較します。無次元で拡散係数と反応率は1。厳密前線の境界値と定数境界を区別し、有限領域の影響を残します。 特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fisher-kpp-special-front-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fisher-kpp-special-front-ja"
                }
              },
              {
                "id": "problem-schnakenberg-2d-boundary-modes",
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes — references and comparison conditions",
                  "ja": "Schnakenberg：2D境界と初期モード：参照・比較条件"
                },
                "note": {
                  "en": "Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained.",
                  "ja": "線形モードの連続・離散記号、角の面所有、平衡、物質収支を照合。K/Q/時間許容差感度を別に測り、参照が資格条件を満たさなければ精度・次数を未確定にします。 精度目標には、新しい細参照が同じ絶対・相対基準に合格した場合だけその参照を用います。旧参照の不合格を合格へ読み替えません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "schnakenberg-2d-boundary-modes",
                "id": "schnakenberg-2d-boundary-modes",
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Finite-grid numerical reference On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds.",
                  "ja": "有限格子の数値参照 [0,2π]²、T=2、a=0.1、b=0.9、Du=0.01、Dv=1。(1,0.9)からの3摂動、12/24/48セルと固定非周期境界を比較します。Neumannの単一・混合モードと、平衡Dirichlet境界の単一モードを区別します。 短時間の小振幅・固定初期値です。一般的な模様選択、成長後の成熟パターン、原著図の再現は主張しません。有限の参照差を連続体誤差の厳密上界と呼びません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-schnakenberg-2d-boundary-modes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-schnakenberg-2d-boundary-modes-ja"
                }
              },
              {
                "id": "problem-keller-segel-forced-flux",
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution — references and comparison conditions",
                  "ja": "Keller–Segel：連成流束の製造解：参照・比較条件"
                },
                "note": {
                  "en": "Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes.",
                  "ja": "36点の源項、96セル状態ベクトル、符号・欠落連成・古い段・面重複の負例を検査。空間・同一MOL時間・正値性・実際の段収支を分けて保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "keller-segel-forced-flux",
                "id": "keller-segel-forced-flux",
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Manufactured solution On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                  "ja": "製造解 単位正方形でT=0.25まで、n=1+0.1e⁻ᵗcos(πx)cos(πy)、c=1+0.05e⁻²ᵗcos(πx)cos(2πy)に対応する外力を製造し、発散零で境界に接する移流を用います。無次元の係数と外力をinputs.jsonに固定。内面・角の所有を明示して製造外力と境界流束を扱います。 著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-keller-segel-forced-flux-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-keller-segel-forced-flux-ja"
                }
              },
              {
                "id": "fisher-kpp-special-front",
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Analytic reference Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects.",
                  "ja": "解析解 D=r=1、T=1、特殊速度5/√6を固定。L=12で空間・時間系列を調べ、L=6/12/24で定数端点の境界系列を比較します。無次元で拡散係数と反応率は1。厳密前線の境界値と定数境界を区別し、有限領域の影響を残します。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fisher-kpp-special-front-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fisher-kpp-special-front-ja"
                }
              },
              {
                "id": "schnakenberg-2d-boundary-modes",
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Finite-grid numerical reference On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data.",
                  "ja": "有限格子の数値参照 [0,2π]²、T=2、a=0.1、b=0.9、Du=0.01、Dv=1。(1,0.9)からの3摂動、12/24/48セルと固定非周期境界を比較します。Neumannの単一・混合モードと、平衡Dirichlet境界の単一モードを区別します。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-schnakenberg-2d-boundary-modes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-schnakenberg-2d-boundary-modes-ja"
                }
              },
              {
                "id": "keller-segel-forced-flux",
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Manufactured solution On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners.",
                  "ja": "製造解 単位正方形でT=0.25まで、n=1+0.1e⁻ᵗcos(πx)cos(πy)、c=1+0.05e⁻²ᵗcos(πx)cos(2πy)に対応する外力を製造し、発散零で境界に接する移流を用います。無次元の係数と外力をinputs.jsonに固定。内面・角の所有を明示して製造外力と境界流束を扱います。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-keller-segel-forced-flux-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-keller-segel-forced-flux-ja"
                }
              },
              {
                "id": "validation-fisher-kpp-special-front",
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front — references and checks",
                  "ja": "Fisher–KPP：特殊波速の厳密前線：参照・検証"
                },
                "note": {
                  "en": "Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin.",
                  "ja": "厳密波形と1/4等値線、同一格子の時間収束、全域と中央領域の境界誤差を別保存します。実数算術の離散障壁と、実測した浮動小数点の余裕を区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en#fisher-kpp-special-front-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja#fisher-kpp-special-front-ja-validation"
                }
              },
              {
                "context_execution_id": "fisher-kpp-special-front",
                "id": "fisher-kpp-special-front",
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Analytic reference Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
                  "ja": "解析解 D=r=1、T=1、特殊速度5/√6を固定。L=12で空間・時間系列を調べ、L=6/12/24で定数端点の境界系列を比較します。無次元で拡散係数と反応率は1。厳密前線の境界値と定数境界を区別し、有限領域の影響を残します。 特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fisher-kpp-special-front-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fisher-kpp-special-front-ja"
                }
              },
              {
                "id": "validation-schnakenberg-2d-boundary-modes",
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes — references and checks",
                  "ja": "Schnakenberg：2D境界と初期モード：参照・検証"
                },
                "note": {
                  "en": "Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained.",
                  "ja": "線形モードの連続・離散記号、角の面所有、平衡、物質収支を照合。K/Q/時間許容差感度を別に測り、参照が資格条件を満たさなければ精度・次数を未確定にします。 精度目標には、新しい細参照が同じ絶対・相対基準に合格した場合だけその参照を用います。旧参照の不合格を合格へ読み替えません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en#schnakenberg-2d-boundary-modes-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja#schnakenberg-2d-boundary-modes-ja-validation"
                }
              },
              {
                "context_execution_id": "schnakenberg-2d-boundary-modes",
                "id": "schnakenberg-2d-boundary-modes",
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Finite-grid numerical reference On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds.",
                  "ja": "有限格子の数値参照 [0,2π]²、T=2、a=0.1、b=0.9、Du=0.01、Dv=1。(1,0.9)からの3摂動、12/24/48セルと固定非周期境界を比較します。Neumannの単一・混合モードと、平衡Dirichlet境界の単一モードを区別します。 短時間の小振幅・固定初期値です。一般的な模様選択、成長後の成熟パターン、原著図の再現は主張しません。有限の参照差を連続体誤差の厳密上界と呼びません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-schnakenberg-2d-boundary-modes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-schnakenberg-2d-boundary-modes-ja"
                }
              },
              {
                "id": "validation-keller-segel-forced-flux",
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution — references and checks",
                  "ja": "Keller–Segel：連成流束の製造解：参照・検証"
                },
                "note": {
                  "en": "Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes.",
                  "ja": "36点の源項、96セル状態ベクトル、符号・欠落連成・古い段・面重複の負例を検査。空間・同一MOL時間・正値性・実際の段収支を分けて保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en#keller-segel-forced-flux-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja#keller-segel-forced-flux-ja-validation"
                }
              },
              {
                "context_execution_id": "keller-segel-forced-flux",
                "id": "keller-segel-forced-flux",
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Manufactured solution On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                  "ja": "製造解 単位正方形でT=0.25まで、n=1+0.1e⁻ᵗcos(πx)cos(πy)、c=1+0.05e⁻²ᵗcos(πx)cos(2πy)に対応する外力を製造し、発散零で境界に接する移流を用います。無次元の係数と外力をinputs.jsonに固定。内面・角の所有を明示して製造外力と境界流束を扱います。 著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-keller-segel-forced-flux-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-keller-segel-forced-flux-ja"
                }
              }
            ]
          },
          "id": "validation-biology-space-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare a special-speed Fisher front, boundary-specific two-dimensional Schnakenberg transients and forced Keller–Segel cell averages and fluxes with independent references.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 Fisherの特殊速度前線、2次元Schnakenbergの境界別過渡、外力付きKeller–Segelのセル平均・流束を独立参照と比べます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-biology-space-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-space-controls/"
        },
        "title": {
          "en": "Biological reaction–diffusion: two-dimensional and boundary controls",
          "ja": "生物反応拡散の2次元・境界検証"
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
        "pointer": "/chapters/validation-biology-space-controls",
        "record_sha256": "037aed975f65612131094ef2db1a84877b39099950f277298e9607978acc2483",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-biology-space-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-space-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Biological reaction–diffusion: two-dimensional and boundary controls\". Linked methods: SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting; Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting. Scope of linked resources: Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE. Linked equations: Fisher–KPP invasion front; Schnakenberg reaction–diffusion; Keller–Segel chemotaxis; Forced advective Keller–Segel manufactured problem; Forced advective Keller–Segel manufactured problem; This execution’s formulation and conditions; Fisher–KPP invasion front; This execution’s formulation and conditions; Schnakenberg reaction–diffusion; This execution’s formulation and conditions; Keller–Segel chemotaxis. Scope of linked resources: Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Linked references: Fisher–KPP: a special-speed exact front — references and comparison conditions; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and comparison conditions; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and comparison conditions; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front — references and checks; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and checks; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and checks; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. Scope of linked resources: Separate profile, phase, grid, time and finite-boundary errors. Linked figures: Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Biological reaction–diffusion: two-dimensional and boundary controls",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-biology-space-controls"
    },
    "coverage": "Resource metadata for chapter validation-biology-space-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_biology_space_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-biology-space-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Biological reaction–diffusion: two-dimensional and boundary controls\". Linked methods: SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting; Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting. Scope of linked resources: Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE. Linked equations: Fisher–KPP invasion front; Schnakenberg reaction–diffusion; Keller–Segel chemotaxis; Forced advective Keller–Segel manufactured problem; Forced advective Keller–Segel manufactured problem; This execution’s formulation and conditions; Fisher–KPP invasion front; This execution’s formulation and conditions; Schnakenberg reaction–diffusion; This execution’s formulation and conditions; Keller–Segel chemotaxis. Scope of linked resources: Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Linked references: Fisher–KPP: a special-speed exact front — references and comparison conditions; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and comparison conditions; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and comparison conditions; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front — references and checks; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and checks; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and checks; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. Scope of linked resources: Separate profile, phase, grid, time and finite-boundary errors. Linked figures: Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-biology-space-controls",
          "生物反応拡散の2次元・境界検証",
          "Biological reaction–diffusion: two-dimensional and boundary controls",
          "nma-chapter-validation-biology-space-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Biological reaction–diffusion: two-dimensional and boundary controls",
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
  "id": "nma-chapter-validation-biology-space-controls",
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
    "validation-biology-space-controls",
    "生物反応拡散の2次元・境界検証",
    "Biological reaction–diffusion: two-dimensional and boundary controls",
    "nma-chapter-validation-biology-space-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Biological reaction–diffusion: two-dimensional and boundary controls",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-biology-space-controls",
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

# Biological reaction–diffusion: two-dimensional and boundary controls

NaN metadata entry for the chapter "Biological reaction–diffusion: two-dimensional and boundary controls". Linked methods: SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting; Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; SSPRK(3,3); Dormand–Prince RK45; Crank–Nicolson; Strang splitting. Scope of linked resources: Use centered second-order differences and SSPRK3 with exact Dirichlet values at every stage. Compare time errors to an independent reference for the same95-unknown semidiscreteODE. Linked equations: Fisher–KPP invasion front; Schnakenberg reaction–diffusion; Keller–Segel chemotaxis; Forced advective Keller–Segel manufactured problem; Forced advective Keller–Segel manufactured problem; This execution’s formulation and conditions; Fisher–KPP invasion front; This execution’s formulation and conditions; Schnakenberg reaction–diffusion; This execution’s formulation and conditions; Keller–Segel chemotaxis. Scope of linked resources: Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Linked references: Fisher–KPP: a special-speed exact front — references and comparison conditions; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and comparison conditions; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and comparison conditions; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front — references and checks; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes — references and checks; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution — references and checks; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. Scope of linked resources: Separate profile, phase, grid, time and finite-boundary errors. Linked figures: Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-biology-space-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-biology-space-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

生物反応拡散の2次元・境界検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
