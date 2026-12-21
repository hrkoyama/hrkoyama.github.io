---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Sparse and nonlinear systems: measure the actual residual\". Linked methods: Armijo-damped Newton; Automatic differentiation; Implicit differentiation and adjoint methods; Gradient and quasi-Newton optimization; Restarted GMRES; BiCGSTAB; Jacobi / diagonal preconditioning; Unpivoted ILU(0); Armijo-damped Newton; Armijo-damped Newton. Scope of linked resources: The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry. Linked equations: Bratu nonlinear boundary-value problem; Linear advection; Heat / diffusion equation; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional Bratu boundary-value problem — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; Nonsymmetric advection-diffusion discrete manufactured system — references and comparison conditions; Damped Newton root of a cubic equation — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; 1D Bratu: Newton–GMRES on the lower branch — references and checks; 1D Bratu: Newton–GMRES on the lower branch. Scope of linked resources: Check a hyperbolic-function continuum solution on the lower branch and mesh refinement. Follow-on sensitivity/inverse examples validate derivatives and objectives separately. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: 1D Bratu: Newton–GMRES on the lower branch; One-dimensional Bratu boundary-value problem — code and validation status; Nonsymmetric advection-diffusion discrete manufactured system — code and validation status; Damped Newton root of a cubic equation — code and validation status. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Linked figures: One-dimensional Bratu boundary-value problem; Nonsymmetric advection-diffusion discrete manufactured system; Damped Newton root of a cubic equation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "sparse-nonlinear",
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
      "en": "Sparse and nonlinear systems: measure the actual residual",
      "ja": "疎行列・非線形方程式系：真の残差を測る"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter sparse-nonlinear. See the original record for evidence and limitations."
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
        "id": "sparse-nonlinear",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "bratu",
                "method_ids": [
                  "newton"
                ],
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES"
                },
                "note": {
                  "en": "Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
                  "ja": "−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-bratu",
                "name": {
                  "en": "One-dimensional Bratu boundary-value problem — code and validation status",
                  "ja": "1次元Bratu非線形境界値問題：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-sparse-advection-diffusion",
                "name": {
                  "en": "Nonsymmetric advection-diffusion discrete manufactured system — code and validation status",
                  "ja": "非対称移流拡散離散系の製造解：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sparse-advection-diffusion/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sparse-advection-diffusion/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-cubic-root",
                "name": {
                  "en": "Damped Newton root of a cubic equation — code and validation status",
                  "ja": "減衰Newton法による3次方程式の求根：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cubic-root/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cubic-root/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "bratu",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "context_problem_id": "sparse-advection-diffusion",
                "id": "linear-advection",
                "name": {
                  "en": "Linear advection",
                  "ja": "線形移流"
                },
                "note": {
                  "en": "Transport at constant speed a: translation, numerical diffusion and stability. This is a steady discrete advection-diffusion matrix. Linked entries explain its transport and diffusion components; neither alone represents the complete matrix problem.",
                  "ja": "一定速度aによる輸送。波形の移動、数値拡散、安定性へ。 定常の離散移流拡散行列です。リンク先は移流項と拡散項の基礎であり、各単独式がこの行列問題全体を表すわけではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-advection-ja"
                }
              },
              {
                "context_problem_id": "sparse-advection-diffusion",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. This is a steady discrete advection-diffusion matrix. Linked entries explain its transport and diffusion components; neither alone represents the complete matrix problem.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 定常の離散移流拡散行列です。リンク先は移流項と拡散項の基礎であり、各単独式がこの行列問題全体を表すわけではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "id": "formulation-bratu",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "31/63/127 interior nodes and a zero initial guess select the lower branch with βtanh(β/2)<2; no upper-branch or bifurcation tracking.",
                  "ja": "31/63/127内部点、零初期値で小さい枝を選ぶ。βtanh(β/2)<2の枝を対象とし、大きい枝や分岐点の追跡を行わない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-bratu-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "bratu",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "e34f1dd633d24164a9f9b10d8c691aa4d8abbe13699ceefbf9ce4262d2a544e1",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/bratu.png",
                  "width": 832
                },
                "name": {
                  "en": "One-dimensional Bratu boundary-value problem",
                  "ja": "1次元Bratu非線形境界値問題"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=ja"
                }
              },
              {
                "id": "sparse-advection-diffusion",
                "image": {
                  "caption": {
                    "en": "Stored true-residual histories of the nonsymmetric discrete system.",
                    "ja": "保存済み非対称離散系の真の残差履歴。"
                  },
                  "height": 494,
                  "sha256": "95f02b8ba8b0d8613aea91a4a14ef285e101686add12a5bf9643912e82b729b9",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/sparse-advection-diffusion.png",
                  "width": 832
                },
                "name": {
                  "en": "Nonsymmetric advection-diffusion discrete manufactured system",
                  "ja": "非対称移流拡散離散系の製造解"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sparse-advection-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sparse-advection-diffusion/?lang=ja"
                }
              },
              {
                "id": "cubic-root",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "82d33eafdf02384a4b338cb034eaa590d2f736c018948bbbbb20d1fe97ea2efb",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/cubic-root.png",
                  "width": 832
                },
                "name": {
                  "en": "Damped Newton root of a cubic equation",
                  "ja": "減衰Newton法による3次方程式の求根"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cubic-root/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cubic-root/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "bratu",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry.",
                  "ja": "共通実行例では減衰Newton法で前進の境界値問題を解きます。関連する自動微分・感度・随伴・係数推定の検証は各手法の別配布版へ進めます。感度・逆問題（1個または2個の係数）の入力と判定は別であり、共通の前進実行例に合算しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu",
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "note": {
                  "en": "The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry.",
                  "ja": "共通実行例では減衰Newton法で前進の境界値問題を解きます。関連する自動微分・感度・随伴・係数推定の検証は各手法の別配布版へ進めます。感度・逆問題（1個または2個の係数）の入力と判定は別であり、共通の前進実行例に合算しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu",
                "id": "adjoint",
                "name": {
                  "en": "Implicit differentiation and adjoint methods",
                  "ja": "陰関数微分・随伴法"
                },
                "note": {
                  "en": "The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry.",
                  "ja": "共通実行例では減衰Newton法で前進の境界値問題を解きます。関連する自動微分・感度・随伴・係数推定の検証は各手法の別配布版へ進めます。感度・逆問題（1個または2個の係数）の入力と判定は別であり、共通の前進実行例に合算しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu",
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "note": {
                  "en": "The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry.",
                  "ja": "共通実行例では減衰Newton法で前進の境界値問題を解きます。関連する自動微分・感度・随伴・係数推定の検証は各手法の別配布版へ進めます。感度・逆問題（1個または2個の係数）の入力と判定は別であり、共通の前進実行例に合算しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              },
              {
                "context_problem_id": "sparse-advection-diffusion",
                "id": "gmres",
                "name": {
                  "en": "Restarted GMRES",
                  "ja": "再始動GMRES"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
                }
              },
              {
                "context_problem_id": "sparse-advection-diffusion",
                "id": "bicgstab",
                "name": {
                  "en": "BiCGSTAB",
                  "ja": "BiCGSTAB"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bicgstab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bicgstab/?lang=ja"
                }
              },
              {
                "context_problem_id": "sparse-advection-diffusion",
                "id": "jacobi-preconditioner",
                "name": {
                  "en": "Jacobi / diagonal preconditioning",
                  "ja": "Jacobi／対角前処理"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=ja"
                }
              },
              {
                "context_problem_id": "sparse-advection-diffusion",
                "id": "ilu0",
                "name": {
                  "en": "Unpivoted ILU(0)",
                  "ja": "ピボット選択なしILU(0)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=ja"
                }
              },
              {
                "context_problem_id": "cubic-root",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-bratu",
                "name": {
                  "en": "One-dimensional Bratu boundary-value problem — references and comparison conditions",
                  "ja": "1次元Bratu非線形境界値問題：参照・比較条件"
                },
                "note": {
                  "en": "Check a hyperbolic-function continuum solution on the lower branch and mesh refinement. Follow-on sensitivity/inverse examples validate derivatives and objectives separately. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "小さい枝の双曲線関数による連続解と格子収束を確認します。感度・逆問題の追補では微分・目的関数を別に検証します。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "bratu",
                "id": "bratu-lower-branch-analytic",
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES"
                },
                "note": {
                  "en": "Analytic reference Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "解析解 既存の残差十分減少による減衰NewtonとILU(0)付きGMRES。解析解u=2log[cosh(β/2)/cosh(β(x−1/2))]。βtanh(β/2)<2で小さい枝を選び、初期値は全点零。内部Newton制御は非線形許容値1e-10、最大30反復。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-lower-branch-analytic-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-lower-branch-analytic-ja"
                }
              },
              {
                "id": "problem-sparse-advection-diffusion",
                "name": {
                  "en": "Nonsymmetric advection-diffusion discrete manufactured system — references and comparison conditions",
                  "ja": "非対称移流拡散離散系の製造解：参照・比較条件"
                },
                "note": {
                  "en": "Use a manufactured discrete system b=A x from a known vector to check true residual and solution error. Distinguish this from verification against an exact continuum advection-diffusion solution.",
                  "ja": "既知の離散ベクトルからb=A xを構成する製造系で、真の残差と解誤差を確認します。連続移流拡散方程式の厳密解を使った検証とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sparse-advection-diffusion/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sparse-advection-diffusion/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-cubic-root",
                "name": {
                  "en": "Damped Newton root of a cubic equation — references and comparison conditions",
                  "ja": "減衰Newton法による3次方程式の求根：参照・比較条件"
                },
                "note": {
                  "en": "Use the known real root x=1 of x³-1=0 and its residual to check Armijo-damped Newton convergence.",
                  "ja": "x³-1=0の既知の実根x=1と残差を用い、Armijo減衰Newtonの収束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cubic-root/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cubic-root/?lang=ja#references-ja"
                }
              },
              {
                "id": "bratu-lower-branch-analytic",
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES"
                },
                "note": {
                  "en": "Analytic reference Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.",
                  "ja": "解析解 既存の残差十分減少による減衰NewtonとILU(0)付きGMRES。解析解u=2log[cosh(β/2)/cosh(β(x−1/2))]。βtanh(β/2)<2で小さい枝を選び、初期値は全点零。内部Newton制御は非線形許容値1e-10、最大30反復。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-lower-branch-analytic-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-lower-branch-analytic-ja"
                }
              },
              {
                "id": "validation-bratu",
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch — references and checks",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES：参照・検証"
                },
                "note": {
                  "en": "CSV carries finest-grid numerical/analytic values and absolute error. JSON retains each mesh's nonlinear residual, Newton iteration count and minimum damping length.",
                  "ja": "CSVは最細格子の数値解・解析解・絶対誤差。JSONには各格子の真の非線形残差、Newton反復数と最小減衰長を記録する。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=en#bratu-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=ja#bratu-ja-validation"
                }
              },
              {
                "context_execution_id": "bratu",
                "id": "bratu-lower-branch-analytic",
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES"
                },
                "note": {
                  "en": "Analytic reference Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "解析解 既存の残差十分減少による減衰NewtonとILU(0)付きGMRES。解析解u=2log[cosh(β/2)/cosh(β(x−1/2))]。βtanh(β/2)<2で小さい枝を選び、初期値は全点零。内部Newton制御は非線形許容値1e-10、最大30反復。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-lower-branch-analytic-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-lower-branch-analytic-ja"
                }
              }
            ]
          },
          "id": "sparse-nonlinear",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sparse-nonlinear/"
        },
        "title": {
          "en": "Sparse and nonlinear systems: measure the actual residual",
          "ja": "疎行列・非線形方程式系：真の残差を測る"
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
        "pointer": "/chapters/sparse-nonlinear",
        "record_sha256": "80d86a0ad672361957ec98d2e7d2dd40d79908b0bcbb46d1fc1ba12cb1a7b6fb",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sparse-nonlinear/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Sparse and nonlinear systems: measure the actual residual\". Linked methods: Armijo-damped Newton; Automatic differentiation; Implicit differentiation and adjoint methods; Gradient and quasi-Newton optimization; Restarted GMRES; BiCGSTAB; Jacobi / diagonal preconditioning; Unpivoted ILU(0); Armijo-damped Newton; Armijo-damped Newton. Scope of linked resources: The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry. Linked equations: Bratu nonlinear boundary-value problem; Linear advection; Heat / diffusion equation; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional Bratu boundary-value problem — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; Nonsymmetric advection-diffusion discrete manufactured system — references and comparison conditions; Damped Newton root of a cubic equation — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; 1D Bratu: Newton–GMRES on the lower branch — references and checks; 1D Bratu: Newton–GMRES on the lower branch. Scope of linked resources: Check a hyperbolic-function continuum solution on the lower branch and mesh refinement. Follow-on sensitivity/inverse examples validate derivatives and objectives separately. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: 1D Bratu: Newton–GMRES on the lower branch; One-dimensional Bratu boundary-value problem — code and validation status; Nonsymmetric advection-diffusion discrete manufactured system — code and validation status; Damped Newton root of a cubic equation — code and validation status. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Linked figures: One-dimensional Bratu boundary-value problem; Nonsymmetric advection-diffusion discrete manufactured system; Damped Newton root of a cubic equation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Sparse and nonlinear systems: measure the actual residual",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-sparse-nonlinear"
    },
    "coverage": "Resource metadata for chapter sparse-nonlinear. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_sparse_nonlinear.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-sparse-nonlinear-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Sparse and nonlinear systems: measure the actual residual\". Linked methods: Armijo-damped Newton; Automatic differentiation; Implicit differentiation and adjoint methods; Gradient and quasi-Newton optimization; Restarted GMRES; BiCGSTAB; Jacobi / diagonal preconditioning; Unpivoted ILU(0); Armijo-damped Newton; Armijo-damped Newton. Scope of linked resources: The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry. Linked equations: Bratu nonlinear boundary-value problem; Linear advection; Heat / diffusion equation; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional Bratu boundary-value problem — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; Nonsymmetric advection-diffusion discrete manufactured system — references and comparison conditions; Damped Newton root of a cubic equation — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; 1D Bratu: Newton–GMRES on the lower branch — references and checks; 1D Bratu: Newton–GMRES on the lower branch. Scope of linked resources: Check a hyperbolic-function continuum solution on the lower branch and mesh refinement. Follow-on sensitivity/inverse examples validate derivatives and objectives separately. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: 1D Bratu: Newton–GMRES on the lower branch; One-dimensional Bratu boundary-value problem — code and validation status; Nonsymmetric advection-diffusion discrete manufactured system — code and validation status; Damped Newton root of a cubic equation — code and validation status. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Linked figures: One-dimensional Bratu boundary-value problem; Nonsymmetric advection-diffusion discrete manufactured system; Damped Newton root of a cubic equation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "sparse-nonlinear",
          "疎行列・非線形方程式系：真の残差を測る",
          "Sparse and nonlinear systems: measure the actual residual",
          "nma-chapter-sparse-nonlinear"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Sparse and nonlinear systems: measure the actual residual",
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
  "id": "nma-chapter-sparse-nonlinear",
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
    "sparse-nonlinear",
    "疎行列・非線形方程式系：真の残差を測る",
    "Sparse and nonlinear systems: measure the actual residual",
    "nma-chapter-sparse-nonlinear"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Sparse and nonlinear systems: measure the actual residual",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-sparse-nonlinear",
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

# Sparse and nonlinear systems: measure the actual residual

NaN metadata entry for the chapter "Sparse and nonlinear systems: measure the actual residual". Linked methods: Armijo-damped Newton; Automatic differentiation; Implicit differentiation and adjoint methods; Gradient and quasi-Newton optimization; Restarted GMRES; BiCGSTAB; Jacobi / diagonal preconditioning; Unpivoted ILU(0); Armijo-damped Newton; Armijo-damped Newton. Scope of linked resources: The common example solves the forward boundary-value problem with damped Newton. Related method pages lead to separate editions for automatic differentiation, sensitivities, adjoints and coefficient fitting. Sensitivity and inverse problems with one or two coefficients have separate inputs and acceptance checks; they are not added to the common forward execution entry. Linked equations: Bratu nonlinear boundary-value problem; Linear advection; Heat / diffusion equation; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional Bratu boundary-value problem — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; Nonsymmetric advection-diffusion discrete manufactured system — references and comparison conditions; Damped Newton root of a cubic equation — references and comparison conditions; 1D Bratu: Newton–GMRES on the lower branch; 1D Bratu: Newton–GMRES on the lower branch — references and checks; 1D Bratu: Newton–GMRES on the lower branch. Scope of linked resources: Check a hyperbolic-function continuum solution on the lower branch and mesh refinement. Follow-on sensitivity/inverse examples validate derivatives and objectives separately. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: 1D Bratu: Newton–GMRES on the lower branch; One-dimensional Bratu boundary-value problem — code and validation status; Nonsymmetric advection-diffusion discrete manufactured system — code and validation status; Damped Newton root of a cubic equation — code and validation status. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Linked figures: One-dimensional Bratu boundary-value problem; Nonsymmetric advection-diffusion discrete manufactured system; Damped Newton root of a cubic equation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-sparse-nonlinear
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/sparse-nonlinear
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

疎行列・非線形方程式系：真の残差を測る



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
