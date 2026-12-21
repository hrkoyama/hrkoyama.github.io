---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Euler reconstruction: PPM, characteristics, WENO-Z and AUSM\". Linked methods: FD WENO5-Z; MUSCL reconstruction; MUSCL reconstruction; Limited PPM reconstruction; WENO5-JS; FD WENO5-Z; Euler characteristic reconstruction; HLL; MUSCL reconstruction; Minmod; Monotonized central / MC; FD WENO5-Z. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Compressible Euler equations; Compressible Euler equations; Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Shu–Osher shock/entropy interaction — references and comparison conditions; Moving contact discontinuity — references and comparison conditions; Smooth two-dimensional Euler entropy wave — references and comparison conditions; Shu–Osher: characteristic WENO-Z and a numerical reference — references and checks. Scope of linked resources: Distinguish the stored high-resolution WENO-Z numerical reference from the separately distributed independent Athena++ reference. Neither is claimed as an exact solution of this shock–density-wave interaction. Linked code: Shu–Osher: characteristic WENO-Z and a numerical reference; Shu–Osher: independent reference and mesh refinement; Smooth two-dimensional Euler entropy wave — code and validation status. Scope of linked resources: Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. Linked figures: Shu–Osher shock/entropy interaction; Moving contact discontinuity; Smooth two-dimensional Euler entropy wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "reconstruction",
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
      "en": "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
      "ja": "Euler再構成：PPM・特性変数・WENO-Z・AUSM"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter reconstruction. See the original record for evidence and limitations."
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
        "id": "reconstruction",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "shu-osher",
                "method_ids": [
                  "weno-z"
                ],
                "name": {
                  "en": "Shu–Osher: characteristic WENO-Z and a numerical reference",
                  "ja": "Shu–Osher：特性WENO-Zと高解像度参照"
                },
                "note": {
                  "en": "Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance.",
                  "ja": "[-5,5]で衝撃波と密度正弦波の干渉をt=1.8まで計算。100/200点の特性FD WENO-Zを800点の同じ実装と比較し、参照との差と近似境界収支を別々に記録する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/shu-osher/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/shu-osher/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "shu-independent",
                "method_ids": [
                  "muscl"
                ],
                "name": {
                  "en": "Shu–Osher: independent reference and mesh refinement",
                  "ja": "Shu–Osher：独立参照と格子収束"
                },
                "note": {
                  "en": "Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code.",
                  "ja": "衝撃波と密度正弦波の相互作用を、同じPython実装の細格子ではなく、別に実行したAthena++の参照と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-entropy-2d",
                "name": {
                  "en": "Smooth two-dimensional Euler entropy wave — code and validation status",
                  "ja": "2次元の滑らかなEulerエントロピー波：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/entropy-2d/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/entropy-2d/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "shu-osher",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "context_problem_id": "moving-contact",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "context_problem_id": "entropy-2d",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "id": "formulation-shu-osher",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Initial jump at x=−4; see the fixed input for the left state. Compares characteristic finite-difference WENO5-Z point values. The 800-point reference is neither exact nor an independent solver.",
                  "ja": "初期不連続x=−4、左状態は固定入力を参照。特性有限差分WENO5-Zの点値を比較する。800点参照は同一方式の数値解であり、厳密解・独立ソルバーではない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-shu-osher-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-shu-osher-ja"
                }
              },
              {
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "shu-osher",
                "image": {
                  "caption": {
                    "en": "Stored Euler density profile, showing one representative method.",
                    "ja": "保存したEuler密度波形（1つの手法を代表表示）。"
                  },
                  "height": 494,
                  "sha256": "0c7f01545cc9c22517f3ec3b332612d8b2e7d4943b145ae646ca377ac40e81f5",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/shu-osher.png",
                  "width": 832
                },
                "name": {
                  "en": "Shu–Osher shock/entropy interaction",
                  "ja": "Shu–Osher衝撃波・エントロピー波干渉"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shu-osher/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shu-osher/?lang=ja"
                }
              },
              {
                "id": "moving-contact",
                "image": {
                  "caption": {
                    "en": "Stored Euler density profile, showing one representative method.",
                    "ja": "保存したEuler密度波形（1つの手法を代表表示）。"
                  },
                  "height": 494,
                  "sha256": "c31fb044c4f7a47d620191620424aabc95f41116e29ae35eff65d1a344cdac71",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/moving-contact.png",
                  "width": 832
                },
                "name": {
                  "en": "Moving contact discontinuity",
                  "ja": "移動接触不連続"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/moving-contact/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/moving-contact/?lang=ja"
                }
              },
              {
                "id": "entropy-2d",
                "image": {
                  "caption": {
                    "en": "Stored refinement study for the 2D entropy wave.",
                    "ja": "保存済み2次元エントロピー波の格子収束。"
                  },
                  "height": 630,
                  "sha256": "b897c263ed234fcbffa37bcfbe86c52a2b3d3cfc3f690f8216707b38539f1543",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/comparisons/smooth-refinement.png",
                  "width": 1050
                },
                "name": {
                  "en": "Smooth two-dimensional Euler entropy wave",
                  "ja": "2次元の滑らかなEulerエントロピー波"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/entropy-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/entropy-2d/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "shu-osher",
                "id": "weno-z",
                "name": {
                  "en": "FD WENO5-Z",
                  "ja": "有限差分WENO5-Z"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=ja"
                }
              },
              {
                "context_problem_id": "shu-osher",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "moving-contact",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "moving-contact",
                "id": "ppm",
                "name": {
                  "en": "Limited PPM reconstruction",
                  "ja": "制限付きPPM再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=ja"
                }
              },
              {
                "context_problem_id": "moving-contact",
                "id": "weno-js",
                "name": {
                  "en": "WENO5-JS",
                  "ja": "WENO5-JS"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=ja"
                }
              },
              {
                "context_problem_id": "moving-contact",
                "id": "weno-z",
                "name": {
                  "en": "FD WENO5-Z",
                  "ja": "有限差分WENO5-Z"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=ja"
                }
              },
              {
                "context_problem_id": "moving-contact",
                "id": "characteristic-reconstruction",
                "name": {
                  "en": "Euler characteristic reconstruction",
                  "ja": "Eulerの特性変数再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/characteristic-reconstruction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/characteristic-reconstruction/?lang=ja"
                }
              },
              {
                "context_problem_id": "entropy-2d",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "entropy-2d",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "entropy-2d",
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "context_problem_id": "entropy-2d",
                "id": "mc",
                "name": {
                  "en": "Monotonized central / MC",
                  "ja": "単調中心勾配制限／MC"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=ja"
                }
              },
              {
                "id": "weno-z",
                "name": {
                  "en": "FD WENO5-Z",
                  "ja": "有限差分WENO5-Z"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-shu-osher",
                "name": {
                  "en": "Shu–Osher shock/entropy interaction — references and comparison conditions",
                  "ja": "Shu–Osher衝撃波・エントロピー波干渉：参照・比較条件"
                },
                "note": {
                  "en": "Distinguish the stored high-resolution WENO-Z numerical reference from the separately distributed independent Athena++ reference. Neither is claimed as an exact solution of this shock–density-wave interaction.",
                  "ja": "保存された高解像度WENO-Z数値参照と、別配布の独立Athena++参照を区別します。どちらもこの衝撃波・密度波相互作用の厳密解という主張ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shu-osher/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shu-osher/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-moving-contact",
                "name": {
                  "en": "Moving contact discontinuity — references and comparison conditions",
                  "ja": "移動接触不連続：参照・比較条件"
                },
                "note": {
                  "en": "The standard is analytic translation of a periodic contact discontinuity at constant pressure and velocity. The complete Sod wave pattern is not a substitute.",
                  "ja": "一定圧力・速度の周期接触不連続の解析的な平行移動が基準です。Sodの波構造全体を代用しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/moving-contact/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/moving-contact/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-entropy-2d",
                "name": {
                  "en": "Smooth two-dimensional Euler entropy wave — references and comparison conditions",
                  "ja": "2次元の滑らかなEulerエントロピー波：参照・比較条件"
                },
                "note": {
                  "en": "Check analytic conserved cell averages and mesh refinement for the 2D periodic sine-density wave with velocity (0.7,0.3) and constant pressure.",
                  "ja": "速度(0.7,0.3)・圧力一定の2次元周期正弦密度波について、解析的な保存変数セル平均と格子収束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/entropy-2d/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/entropy-2d/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-shu-osher",
                "name": {
                  "en": "Shu–Osher: characteristic WENO-Z and a numerical reference — references and checks",
                  "ja": "Shu–Osher：特性WENO-Zと高解像度参照：参照・検証"
                },
                "note": {
                  "en": "Higher-resolution conserved point values are linearly interpolated to each 100/200-point grid's centers. Errors are averaged at matching locations and t=1.8; CSV pairs the 200-point solution and reference. The 0.2% approximate-balance allowance accommodates fixed-boundary discretization and is separate from the density-error bound of 0.15.",
                  "ja": "高解像度の保存変数の点値を各100/200点の格子中心へ線形補間する。誤差はそれぞれ同じ場所・t=1.8で平均する。CSVは200点の計算・参照を並べる。近似収支の許容値0.2%は固定境界の離散化誤差を許すためであり、密度誤差0.15の判定とは別。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/shu-osher/?lang=en#shu-osher-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/shu-osher/?lang=ja#shu-osher-ja-validation"
                }
              }
            ]
          },
          "id": "reconstruction",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/reconstruction/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction/"
        },
        "title": {
          "en": "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
          "ja": "Euler再構成：PPM・特性変数・WENO-Z・AUSM"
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
        "pointer": "/chapters/reconstruction",
        "record_sha256": "131fe6beeabb4d74629ede0dbc12a426f80e12800fcf392608d7c408040c1174",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/reconstruction/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Euler reconstruction: PPM, characteristics, WENO-Z and AUSM\". Linked methods: FD WENO5-Z; MUSCL reconstruction; MUSCL reconstruction; Limited PPM reconstruction; WENO5-JS; FD WENO5-Z; Euler characteristic reconstruction; HLL; MUSCL reconstruction; Minmod; Monotonized central / MC; FD WENO5-Z. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Compressible Euler equations; Compressible Euler equations; Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Shu–Osher shock/entropy interaction — references and comparison conditions; Moving contact discontinuity — references and comparison conditions; Smooth two-dimensional Euler entropy wave — references and comparison conditions; Shu–Osher: characteristic WENO-Z and a numerical reference — references and checks. Scope of linked resources: Distinguish the stored high-resolution WENO-Z numerical reference from the separately distributed independent Athena++ reference. Neither is claimed as an exact solution of this shock–density-wave interaction. Linked code: Shu–Osher: characteristic WENO-Z and a numerical reference; Shu–Osher: independent reference and mesh refinement; Smooth two-dimensional Euler entropy wave — code and validation status. Scope of linked resources: Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. Linked figures: Shu–Osher shock/entropy interaction; Moving contact discontinuity; Smooth two-dimensional Euler entropy wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-reconstruction"
    },
    "coverage": "Resource metadata for chapter reconstruction. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_reconstruction.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-reconstruction-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Euler reconstruction: PPM, characteristics, WENO-Z and AUSM\". Linked methods: FD WENO5-Z; MUSCL reconstruction; MUSCL reconstruction; Limited PPM reconstruction; WENO5-JS; FD WENO5-Z; Euler characteristic reconstruction; HLL; MUSCL reconstruction; Minmod; Monotonized central / MC; FD WENO5-Z. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Compressible Euler equations; Compressible Euler equations; Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Shu–Osher shock/entropy interaction — references and comparison conditions; Moving contact discontinuity — references and comparison conditions; Smooth two-dimensional Euler entropy wave — references and comparison conditions; Shu–Osher: characteristic WENO-Z and a numerical reference — references and checks. Scope of linked resources: Distinguish the stored high-resolution WENO-Z numerical reference from the separately distributed independent Athena++ reference. Neither is claimed as an exact solution of this shock–density-wave interaction. Linked code: Shu–Osher: characteristic WENO-Z and a numerical reference; Shu–Osher: independent reference and mesh refinement; Smooth two-dimensional Euler entropy wave — code and validation status. Scope of linked resources: Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. Linked figures: Shu–Osher shock/entropy interaction; Moving contact discontinuity; Smooth two-dimensional Euler entropy wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "reconstruction",
          "Euler再構成：PPM・特性変数・WENO-Z・AUSM",
          "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
          "nma-chapter-reconstruction"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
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
  "id": "nma-chapter-reconstruction",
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
    "reconstruction",
    "Euler再構成：PPM・特性変数・WENO-Z・AUSM",
    "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
    "nma-chapter-reconstruction"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-reconstruction",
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

# Euler reconstruction: PPM, characteristics, WENO-Z and AUSM

NaN metadata entry for the chapter "Euler reconstruction: PPM, characteristics, WENO-Z and AUSM". Linked methods: FD WENO5-Z; MUSCL reconstruction; MUSCL reconstruction; Limited PPM reconstruction; WENO5-JS; FD WENO5-Z; Euler characteristic reconstruction; HLL; MUSCL reconstruction; Minmod; Monotonized central / MC; FD WENO5-Z. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Compressible Euler equations; Compressible Euler equations; Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Shu–Osher shock/entropy interaction — references and comparison conditions; Moving contact discontinuity — references and comparison conditions; Smooth two-dimensional Euler entropy wave — references and comparison conditions; Shu–Osher: characteristic WENO-Z and a numerical reference — references and checks. Scope of linked resources: Distinguish the stored high-resolution WENO-Z numerical reference from the separately distributed independent Athena++ reference. Neither is claimed as an exact solution of this shock–density-wave interaction. Linked code: Shu–Osher: characteristic WENO-Z and a numerical reference; Shu–Osher: independent reference and mesh refinement; Smooth two-dimensional Euler entropy wave — code and validation status. Scope of linked resources: Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. Linked figures: Shu–Osher shock/entropy interaction; Moving contact discontinuity; Smooth two-dimensional Euler entropy wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-reconstruction
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/reconstruction
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Euler再構成：PPM・特性変数・WENO-Z・AUSM



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
