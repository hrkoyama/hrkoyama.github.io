---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. 31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.",
      "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000014",
      "kind": "case",
      "legacy_ids": [
        "bratu-fold-sensitivity"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-24/adjoint/cases.json",
              "pointer": "/1",
              "role": "case-definition",
              "sha256": "84030517ebd69413e5c34aaf5e287c1d6a25b0c586261de2c7c1ca38dd90a6d4"
            },
            {
              "path": "code/validated-examples/2026-11-24/adjoint/inputs.json",
              "role": "input",
              "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7"
            },
            {
              "path": "code/validated-examples/2026-11-24/adjoint/acceptance.json",
              "role": "acceptance",
              "sha256": "716a7be9c080b66cbda6a35dd7b8be8d8d00cc4bb69673f3a0184c3406cf792d"
            },
            {
              "path": "code/validated-examples/2026-11-24/adjoint/cases.json",
              "pointer": "/1/formulas",
              "role": "reference",
              "sha256": "44d99f129b23651a6ce24d88db2df38dcfa74145a9a48d66c249631dc5f27e0b"
            },
            {
              "path": "code/validated-examples/2026-11-24/adjoint/cases.json",
              "pointer": "/1/validation",
              "role": "reference",
              "sha256": "45c9cb4ae872192f2af0c9084f52bcb16e27573534f107e8a4f04311de5bd6f2"
            },
            {
              "path": "code/validated-examples/2026-11-24/adjoint/results/result.json",
              "pointer": "/cases/1",
              "role": "saved-result",
              "sha256": "0791598cc875f674f4db83dd1ae5c8a4daebad059a6fa3bec41ec853157412b4"
            },
            {
              "path": "code/validated-examples/2026-11-24/adjoint/verification.json",
              "role": "saved-verification",
              "sha256": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604"
            }
          ],
          "label": {
            "en": "Bratu sensitivity near the discrete fold",
            "ja": "離散fold近傍のBratu感度"
          },
          "problem_refs": [
            "NMA-P-000013@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000018@00"
          ]
        }
      ]
    },
    "legacy_id": "bratu-fold-sensitivity",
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
      "en": "Bratu sensitivity near the discrete fold",
      "ja": "離散fold近傍のBratu感度"
    },
    "original_metadata_description": {
      "en": "At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.",
      "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
    },
    "records": [
      {
        "additional_figures": [
          {
            "caption": {
              "en": "Bratu sensitivity near the discrete fold. Preview from actual saved numerical data for a one-dimensional problem.",
              "ja": "離散fold近傍のBratu感度。実際の保存数値データの縮小図で、1次元問題です。"
            },
            "file": "bratu-fold-sensitivity-preview.png"
          }
        ],
        "algorithm": {
          "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
          "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
        },
        "assumptions": {
          "en": "31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.",
          "ja": "内点31/63、離散fold anchorとの差.1/.01/.001。各状態は零初期値からの下枝。λの文字列を一度binary floatへ変換し、参照はその正確な値をDecimalで評価します。"
        },
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "id": "cvodes-adjoint",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "official-documentation-selected-sections",
            "review_scope": "Skeleton forward/backward tolerance and solver setup; Nd checkpoint spacing/interpolation; selected sections only. Our fixed-step discrete transpose/replay is not CVODES interpolation-based ASA or an optimal schedule.",
            "role": "selected-primary-method-or-equation",
            "title": "SUNDIALS CVODES adjoint usage",
            "url": "https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "jax-vjp",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "official-documentation-selected-API",
            "review_scope": "Reverse-mode cotangent map definition and input/output shapes. Terminology only; no JAX implementation, library-equivalence or framework execution claim.",
            "role": "terminology-only",
            "title": "JAX vjp API",
            "url": "https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "decimal",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "official-documentation-selected-API",
            "review_scope": "Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle.",
            "role": "selected-primary-method-or-equation",
            "title": "Python3.12.16 decimal documentation",
            "url": "https://docs.python.org/3.12/library/decimal.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "arclength",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "author-paper-selected-equations",
            "review_scope": "Section2.1 implicit sensitivity and2.2 simple-fold definition/arclength equations, printed265–267. Full proofs/experiments not audited; no reference table copied. Continuation already exists in56.",
            "role": "selected-primary-method-or-equation",
            "title": "Dickson,Kelley,Ipsen,Kevrekidis:Condition Estimates for Pseudo-Arclength Continuation",
            "url": "https://ipsen.math.ncsu.edu/ps/sinum65438.pdf"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "bratu-family",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "author-teaching-source-selected-equation",
            "review_scope": "Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state.",
            "role": "selected-primary-method-or-equation",
            "title": "Author-hosted INF5620 nonlinear exercises,Problem8,Eq52",
            "url": "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "python312-sumprod",
            "review": {
              "en": "Selectedofficial math.sumprod API read;accessdate is notpublicationyear,no globalcorrectrounding claim.",
              "ja": "math.sumprodの公式API選択箇所を確認。閲覧日は出版年ではなく、一般の正丸め保証ではありません。"
            },
            "review_level": "official-selected-API",
            "review_scope": "Selected math.sumprod definition,matching-length error,added-in3.12 and builtinfloat/mixedfloat intermediate arithmetic semantics only. No full CPython C implementation audit by this author. Documented extended intermediate precision; no wholeCPython audit or universal correctrounding claim.",
            "role": "algorithm-precision-contract",
            "title": "Python3.12.16 math documentation,math.sumprod",
            "url": "https://docs.python.org/3.12/library/math.html#math.sumprod"
          }
        ],
        "code_files": [
          "run.py",
          "operators.py",
          "krylov.py",
          "newton.py",
          "fold_study.py",
          "references/modal_decimal.py",
          "references/shooting_decimal.py",
          "references/linear_oracle.py",
          "balanced_operator.py",
          "state_linear.py",
          "state_expansion.py",
          "state_krylov.py",
          "state_jacobian.py"
        ],
        "data_files": [
          "results/bratu-fold-sensitivity/n31-point0-partial-linear.memory.jsonl",
          "results/bratu-fold-sensitivity/n31-point1-partial-linear.memory.jsonl",
          "results/bratu-fold-sensitivity/n31-point2-partial-linear.memory.jsonl",
          "results/bratu-fold-sensitivity/n63-point0-partial-linear.memory.jsonl",
          "results/bratu-fold-sensitivity/n63-point1-partial-linear.memory.jsonl",
          "results/bratu-fold-sensitivity/n63-point2-partial-linear.memory.jsonl"
        ],
        "domains": [
          "pde",
          "linear-algebra",
          "inverse-problems"
        ],
        "edition": "2026-11-24",
        "editorial_note": {
          "en": "The continuum fold is not the discrete fold. rtol1e-4/1e-8 targets are required; requested1e-12 is observational and unmet is never called converged. Independent accuracy of the returned gradient is a separate gate. Eigenvalue/roundoff scales are floating diagnostics, not certified intervals. Bratu J is symmetric; the nonsymmetric transpose is a separate operator control. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
          "ja": "連続foldは離散foldではありません。rtol1e-4/1e-8は達成必須、requested1e-12は観測のみで未達を収束と表示しません。返却候補の独立勾配精度は別判定。最小固有値/丸めscaleは浮動小数点の診断で保証区間ではありません。BratuのJは対称であり、非対称転置は別の演算子対照です。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
        },
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja"
        },
        "execution_navigation": {
          "equations": [
            {
              "id": "bratu",
              "name": {
                "en": "Bratu nonlinear boundary-value problem",
                "ja": "Bratu非線形境界値問題"
              },
              "note": {
                "en": "31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.",
                "ja": "内点31/63、離散fold anchorとの差.1/.01/.001。各状態は零初期値からの下枝。λの文字列を一度binary floatへ変換し、参照はその正確な値をDecimalで評価します。"
              },
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
              }
            }
          ],
          "figure": {
            "caption": {
              "en": "Bratu sensitivity near the discrete fold: saved validation figure for this execution.",
              "ja": "離散fold近傍のBratu感度：この実行例の保存済み検証図。"
            },
            "height": 1109,
            "kind": "case-validation",
            "sha256": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png",
            "width": 1562
          },
          "formulation": {
            "latex": [
              "G(u,\\lambda)=A_hu-\\lambda e^u=0,\\quad Js=e^u,\\quad J^Tp=hu",
              "\\mathcal J=\\tfrac12h\\sum_i u_i^2+0.025\\lambda^2,\\quad \\mathcal J_\\lambda=0.05\\lambda+p^Te^u",
              "q^T(s_D-\\hat s)-p_D^Tr=-p_D^Tr_D+r_{p,D}^T(s_D-\\hat s)"
            ],
            "note": {
              "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
              "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
            },
            "role": "example-definition",
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en#bratu-fold-sensitivity-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja#bratu-fold-sensitivity-ja-algorithm"
            }
          },
          "id": "bratu-fold-sensitivity",
          "kind": "supplement",
          "methods": [
            {
              "id": "adjoint",
              "name": {
                "en": "Implicit differentiation and adjoint methods",
                "ja": "陰関数微分・随伴法"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
              }
            },
            {
              "id": "gmres",
              "name": {
                "en": "Restarted GMRES",
                "ja": "再始動GMRES"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
              }
            },
            {
              "id": "centered-difference",
              "name": {
                "en": "Centered spatial difference",
                "ja": "空間中心差分"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
              }
            },
            {
              "id": "newton",
              "name": {
                "en": "Armijo-damped Newton",
                "ja": "Armijo減衰Newton法"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "Bratu sensitivity near the discrete fold",
            "ja": "離散fold近傍のBratu感度"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja"
                },
                "id": "bratu-fold-sensitivity",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Bratu sensitivity near the discrete fold",
                  "ja": "離散fold近傍のBratu感度"
                },
                "scope": {
                  "en": "At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.",
                  "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=ja"
            },
            "id": "bratu-fold-sensitivity",
            "image": {
              "caption": {
                "en": "Bratu sensitivity near the discrete fold. Preview from actual saved numerical data for a one-dimensional problem.",
                "ja": "離散fold近傍のBratu感度。実際の保存数値データの縮小図で、1次元問題です。"
              },
              "height": 643,
              "sha256": "99700121735f00cb3e4207a2e2d27236770b928d8cb547ff5893d81cda75fc28",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity-preview.png",
              "width": 1067
            },
            "name": {
              "en": "Bratu sensitivity near the discrete fold",
              "ja": "離散fold近傍のBratu感度"
            }
          },
          "references": {
            "cases": [
              {
                "id": "bratu-fold-sensitivity",
                "kind": "numerical-reference",
                "note": {
                  "en": "The continuum fold is not the discrete fold. rtol1e-4/1e-8 targets are required; requested1e-12 is observational and unmet is never called converged. Independent accuracy of the returned gradient is a separate gate. Eigenvalue/roundoff scales are floating diagnostics, not certified intervals. Bratu J is symmetric; the nonsymmetric transpose is a separate operator control. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
                  "ja": "連続foldは離散foldではありません。rtol1e-4/1e-8は達成必須、requested1e-12は観測のみで未達を収束と表示しません。返却候補の独立勾配精度は別判定。最小固有値/丸めscaleは浮動小数点の診断で保証区間ではありません。BratuのJは対称であり、非対称転置は別の演算子対照です。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
                },
                "relation": "same-problem",
                "title": {
                  "en": "Discrete Bratu shooting, tangent and adjoint references near a fold",
                  "ja": "離散fold近傍のBratu shooting・接線・随伴参照"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-fold-sensitivity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-fold-sensitivity-ja"
                }
              }
            ],
            "note": {
              "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Fullownership evidence is in the JSONL file/byteoffset/recordSHA referenced by each linear_memory summary;only compact summaries enter case metrics.",
              "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。 所有配列の全詳細はrecordsのlinear_memory内のfile/byteoffset/recordSHAからJSONLへ辿れ、本文には要約だけを表示します。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en#bratu-fold-sensitivity-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja#bratu-fold-sensitivity-ja-validation"
            }
          }
        },
        "formulas": [
          "G(u,\\lambda)=A_hu-\\lambda e^u=0,\\quad Js=e^u,\\quad J^Tp=hu",
          "\\mathcal J=\\tfrac12h\\sum_i u_i^2+0.025\\lambda^2,\\quad \\mathcal J_\\lambda=0.05\\lambda+p^Te^u",
          "q^T(s_D-\\hat s)-p_D^Tr=-p_D^Tr_D+r_{p,D}^T(s_D-\\hat s)"
        ],
        "gallery_figure": "bratu-fold-sensitivity-preview.png",
        "group": "adjoint",
        "id": "bratu-fold-sensitivity",
        "limits": {
          "en": "The continuum fold is not the discrete fold. rtol1e-4/1e-8 targets are required; requested1e-12 is observational and unmet is never called converged. Independent accuracy of the returned gradient is a separate gate. Eigenvalue/roundoff scales are floating diagnostics, not certified intervals. Bratu J is symmetric; the nonsymmetric transpose is a separate operator control. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
          "ja": "連続foldは離散foldではありません。rtol1e-4/1e-8は達成必須、requested1e-12は観測のみで未達を収束と表示しません。返却候補の独立勾配精度は別判定。最小固有値/丸めscaleは浮動小数点の診断で保証区間ではありません。BratuのJは対称であり、非対称転置は別の演算子対照です。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
        },
        "measured": {
          "checks": {
            "n31-point0-FD-complete": true,
            "n31-point0-GMRES-fixed-targets": true,
            "n31-point0-below-discrete-fold": true,
            "n31-point0-direct-duality": true,
            "n31-point0-finite-state-branches": true,
            "n31-point0-residual-identities": true,
            "n31-point0-state-residuals": true,
            "n31-point0-strict-gradient-reference": true,
            "n31-point0-strict-state-reference": true,
            "n31-point1-FD-complete": true,
            "n31-point1-GMRES-fixed-targets": true,
            "n31-point1-below-discrete-fold": true,
            "n31-point1-direct-duality": true,
            "n31-point1-finite-state-branches": true,
            "n31-point1-residual-identities": true,
            "n31-point1-state-residuals": true,
            "n31-point1-strict-gradient-reference": true,
            "n31-point1-strict-state-reference": true,
            "n31-point2-FD-complete": true,
            "n31-point2-GMRES-fixed-targets": true,
            "n31-point2-below-discrete-fold": true,
            "n31-point2-direct-duality": true,
            "n31-point2-finite-state-branches": true,
            "n31-point2-residual-identities": true,
            "n31-point2-state-residuals": true,
            "n31-point2-strict-gradient-reference": true,
            "n31-point2-strict-state-reference": true,
            "n63-point0-FD-complete": true,
            "n63-point0-GMRES-fixed-targets": true,
            "n63-point0-below-discrete-fold": true,
            "n63-point0-direct-duality": true,
            "n63-point0-finite-state-branches": true,
            "n63-point0-residual-identities": true,
            "n63-point0-state-residuals": true,
            "n63-point0-strict-gradient-reference": true,
            "n63-point0-strict-state-reference": true,
            "n63-point1-FD-complete": true,
            "n63-point1-GMRES-fixed-targets": true,
            "n63-point1-below-discrete-fold": true,
            "n63-point1-direct-duality": true,
            "n63-point1-finite-state-branches": true,
            "n63-point1-residual-identities": true,
            "n63-point1-state-residuals": true,
            "n63-point1-strict-gradient-reference": true,
            "n63-point1-strict-state-reference": true,
            "n63-point2-FD-complete": true,
            "n63-point2-GMRES-fixed-targets": true,
            "n63-point2-below-discrete-fold": true,
            "n63-point2-direct-duality": true,
            "n63-point2-finite-state-branches": true,
            "n63-point2-residual-identities": true,
            "n63-point2-state-residuals": true,
            "n63-point2-strict-gradient-reference": true,
            "n63-point2-strict-state-reference": true,
            "qualified-cache": true
          },
          "id": "bratu-fold-sensitivity",
          "metrics": {
            "FD_state_solves": 36,
            "principal_records": 6,
            "tight_target_policy": "1e-12 observational; exact returned candidate retained. Passing case does not imply target attained."
          },
          "passed": true,
          "records": [
            {
              "field_file": "n31-point0.npz",
              "metrics": {
                "FD": [
                  {
                    "derivative": 0.7343677499155321,
                    "residual_minus": 5.215874560487807e-14,
                    "residual_plus": 6.268455269650404e-14,
                    "step": 0.0001
                  },
                  {
                    "derivative": 0.7343676505344731,
                    "residual_minus": 5.869841631550479e-14,
                    "residual_plus": 7.430702051947257e-14,
                    "step": 1e-05
                  },
                  {
                    "derivative": 0.7343676495241702,
                    "residual_minus": 7.466487152163297e-14,
                    "residual_plus": 6.35216410233724e-14,
                    "step": 1e-06
                  }
                ],
                "delta": 0.1,
                "gradient": 0.734367649614063,
                "gradient_error": 1.1102230246251565e-16,
                "identities": [
                  {
                    "adjoint_defect": 1.0533870016898474e-17,
                    "approximate_adjoint_cross_term": 4.0464501791426086e-13,
                    "approximate_cross_defect": 2.90723222279111e-17,
                    "direct_adjoint_residual": 8.096237808912392e-15,
                    "direct_tangent_residual": 8.236774773290206e-13,
                    "finite_reference_bound": 1.1587495793773526e-09,
                    "scale": 1.0,
                    "tangent_defect": 2.907230838000222e-17,
                    "tangent_error": 1.1587495503049325e-09
                  },
                  {
                    "adjoint_defect": 5.124497444898018e-18,
                    "approximate_adjoint_cross_term": 2.913013428036271e-23,
                    "approximate_cross_defect": 3.376087866546411e-17,
                    "direct_adjoint_residual": 8.096237808912392e-15,
                    "direct_tangent_residual": 8.236774773290206e-13,
                    "finite_reference_bound": 2.2900547369456656e-15,
                    "scale": 1.0,
                    "tangent_defect": 3.3760878665406126e-17,
                    "tangent_error": 2.256293858279035e-15
                  },
                  {
                    "adjoint_defect": 9.07872073811267e-18,
                    "approximate_adjoint_cross_term": 5.454438232561243e-30,
                    "approximate_cross_defect": 4.962252001799919e-17,
                    "direct_adjoint_residual": 8.096237808912392e-15,
                    "direct_tangent_residual": 8.236774773290206e-13,
                    "finite_reference_bound": 2.193067855243678e-15,
                    "scale": 1.0,
                    "tangent_defect": 4.9622520018001555e-17,
                    "tangent_error": 2.1434453352256763e-15
                  }
                ],
                "lambda": 3.4120449324441493,
                "linear_statuses": [
                  {
                    "adjoint": {
                      "actual_true_residual": 8.750472545482046e-06,
                      "basis_columns": 4,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 7,
                        "factor_builds": 1,
                        "preconditioner": 3
                      },
                      "finite_candidate": true,
                      "iterations": 3,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.1688798590594612e-05,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.8505134417216963e-13,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 0.0001,
                    "tangent": {
                      "actual_true_residual": 3.152912064833782e-05,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 0.0010986897897798764,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.6326665387033306e-11,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.2789829665557707e-10,
                      "basis_columns": 6,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 11,
                        "factor_builds": 1,
                        "preconditioner": 5
                      },
                      "finite_candidate": true,
                      "iterations": 5,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.1688798590594611e-09,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.8505134944522546e-13,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-08,
                    "tangent": {
                      "actual_true_residual": 3.6095768982502443e-10,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.0986897897798763e-07,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.6326665332830293e-11,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.280966918738159e-14,
                      "basis_columns": 8,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 15,
                        "factor_builds": 1,
                        "preconditioner": 7
                      },
                      "finite_candidate": true,
                      "iterations": 7,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.168879859059461e-13,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.850513494452264e-13,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-12,
                    "tangent": {
                      "actual_true_residual": 1.9112682810520096e-12,
                      "basis_columns": 8,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 15,
                        "factor_builds": 1,
                        "preconditioner": 7
                      },
                      "finite_candidate": true,
                      "iterations": 7,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.0986897897798762e-11,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.632666533283029e-11,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  }
                ],
                "loose_direct_gradient": 0.7343676483622308,
                "loose_state_error": 4.622343618976288e-10,
                "newton_loose": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.6190494186087127e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45192,
                      "full_inventory_evidence": {
                        "byte_offset": 0,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24082,
                        "record_sha256": "aa73617be18be7a3e90d7c6e245c51bd313b38b55bab7284f0dea5a2264e685f"
                      },
                      "observed_named_peak_owned_bytes": 23552,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.638855816506662e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 9.498731089618653e-12,
                    "residual": 3.3583085830684163,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.0127665136170302e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 24082,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24797,
                        "record_sha256": "27db174a52038ba31e740b034285186afe360d3a3990696ff0fcd9c83b537b3a"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.0015272434462778e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.6257554822250868e-12,
                    "residual": 0.5747913630162822,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.76376487401846e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 48879,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "8251d25865e5865510efce3ddb01593005144817a1ee4ed93e0488468f5f6838"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.08170566002335e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.5947456773675703e-13,
                    "residual": 0.09173811319605453,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.5420851500031955e-17,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 77116,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "cf2577ec8d49abf314578c6a21225b6a192c82aa17bb51b4441cc11fe4071669"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 9.664105190662419e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.6014002102546867e-14,
                    "residual": 0.005661804740323259,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.409997515213913e-16,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 105353,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24780,
                        "record_sha256": "3061212026932ac3daa1a9def7ad3ba517bce5fea4f6c5f08b2b24d474923887"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.4158656779437319e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.865349529886186e-05,
                    "step": 4
                  }
                ],
                "newton_strict": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.6190494186087127e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45192,
                      "full_inventory_evidence": {
                        "byte_offset": 130133,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24082,
                        "record_sha256": "aa73617be18be7a3e90d7c6e245c51bd313b38b55bab7284f0dea5a2264e685f"
                      },
                      "observed_named_peak_owned_bytes": 23552,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.638855816506662e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 9.498731089618653e-12,
                    "residual": 3.3583085830684163,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.0127665136170302e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 154215,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24797,
                        "record_sha256": "27db174a52038ba31e740b034285186afe360d3a3990696ff0fcd9c83b537b3a"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.0015272434462778e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.6257554822250868e-12,
                    "residual": 0.5747913630162822,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.76376487401846e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 179012,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "8251d25865e5865510efce3ddb01593005144817a1ee4ed93e0488468f5f6838"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.08170566002335e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.5947456773675703e-13,
                    "residual": 0.09173811319605453,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.5420851500031955e-17,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 207249,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "cf2577ec8d49abf314578c6a21225b6a192c82aa17bb51b4441cc11fe4071669"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 9.664105190662419e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.6014002102546867e-14,
                    "residual": 0.005661804740323259,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.409997515213913e-16,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 235486,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24780,
                        "record_sha256": "3061212026932ac3daa1a9def7ad3ba517bce5fea4f6c5f08b2b24d474923887"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.4158656779437319e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.865349529886186e-05,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.780570344012639e-16,
                    "linear_iterations": 4,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45424,
                      "full_inventory_evidence": {
                        "byte_offset": 260266,
                        "file": "n31-point0-partial-linear.memory.jsonl",
                        "record_bytes": 17900,
                        "record_sha256": "de238bcb40b9465ed4279ef10eb6aa3ec7d0627ba9cbf74eaa9ceabce24ec0d9"
                      },
                      "observed_named_peak_owned_bytes": 23784,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 5.780570239514778e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 7.488300069838857e-10,
                    "step": 5
                  }
                ],
                "reference_gradient": 0.7343676496140631,
                "sigma_estimate": 2.236876191223928,
                "sigma_is_certified_bound": false,
                "state_error": 1.1102230246251565e-16
              },
              "n": 31,
              "point": 0
            },
            {
              "field_file": "n31-point1.npz",
              "metrics": {
                "FD": [
                  {
                    "derivative": 2.4815146640638774,
                    "residual_minus": 3.216453296459216e-13,
                    "residual_plus": 3.942286590607133e-13,
                    "step": 0.0001
                  },
                  {
                    "derivative": 2.4814826121100086,
                    "residual_minus": 3.4892115994956767e-13,
                    "residual_plus": 3.4574312956215895e-13,
                    "step": 1e-05
                  },
                  {
                    "derivative": 2.4814822905394607,
                    "residual_minus": 3.5977251194443505e-13,
                    "residual_plus": 3.5105885794014594e-13,
                    "step": 1e-06
                  }
                ],
                "delta": 0.01,
                "gradient": 2.4814822878745963,
                "gradient_error": 1.745714683920596e-11,
                "identities": [
                  {
                    "adjoint_defect": 7.645257040513157e-16,
                    "approximate_adjoint_cross_term": 7.177839555826951e-14,
                    "approximate_cross_defect": 6.258044846198637e-16,
                    "direct_adjoint_residual": 2.406441317032096e-14,
                    "direct_tangent_residual": 2.496100024384241e-12,
                    "finite_reference_bound": 4.651128212029947e-08,
                    "scale": 1.0,
                    "tangent_defect": 6.258042056527856e-16,
                    "tangent_error": 4.651111191755069e-08
                  },
                  {
                    "adjoint_defect": 4.594638052562819e-16,
                    "approximate_adjoint_cross_term": 2.4964941771399978e-21,
                    "approximate_cross_defect": 6.990978146267097e-16,
                    "direct_adjoint_residual": 2.406441317032096e-14,
                    "direct_tangent_residual": 2.496100024384241e-12,
                    "finite_reference_bound": 9.591338792553432e-14,
                    "scale": 1.0,
                    "tangent_defect": 6.990978146233775e-16,
                    "tangent_error": 7.43626504307269e-14
                  },
                  {
                    "adjoint_defect": 4.531876653003858e-16,
                    "approximate_adjoint_cross_term": -4.8089315153382647e-29,
                    "approximate_cross_defect": 4.4026099253110873e-16,
                    "direct_adjoint_residual": 2.406441317032096e-14,
                    "direct_tangent_residual": 2.496100024384241e-12,
                    "finite_reference_bound": 8.50379325317584e-14,
                    "scale": 1.0,
                    "tangent_defect": 4.402609925311466e-16,
                    "tangent_error": 8.547819352428281e-14
                  }
                ],
                "lambda": 3.5020449324441496,
                "linear_statuses": [
                  {
                    "adjoint": {
                      "actual_true_residual": 3.518220318486314e-07,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.3842180194876145e-05,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.0107560124734084e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 0.0001,
                    "tangent": {
                      "actual_true_residual": 0.00019714595304193733,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 0.001260087574940213,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 9.09566401832955e-11,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.2950765742445279e-09,
                      "basis_columns": 6,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 11,
                        "factor_builds": 1,
                        "preconditioner": 5
                      },
                      "finite_candidate": true,
                      "iterations": 5,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.3842180194876144e-09,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.0107560124201328e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-08,
                    "tangent": {
                      "actual_true_residual": 3.106891573848694e-09,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.260087574940213e-07,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 9.095663835006967e-11,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 4.3337229159523486e-14,
                      "basis_columns": 8,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 15,
                        "factor_builds": 1,
                        "preconditioner": 7
                      },
                      "finite_candidate": true,
                      "iterations": 7,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.3842180194876145e-13,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.0107560124201653e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-12,
                    "tangent": {
                      "actual_true_residual": 7.665344862958791e-12,
                      "basis_columns": 8,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 15,
                        "factor_builds": 1,
                        "preconditioner": 7
                      },
                      "finite_candidate": true,
                      "iterations": 7,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.260087574940213e-11,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 9.095663835006923e-11,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  }
                ],
                "loose_direct_gradient": 2.4814822878746865,
                "loose_state_error": 6.137312880127865e-13,
                "newton_loose": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.4113084310179934e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45192,
                      "full_inventory_evidence": {
                        "byte_offset": 0,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24082,
                        "record_sha256": "8eb48320bbda59ca709455c27bb6a6d112bbc2bc2ad75e88fbc8aa0eaf59e399"
                      },
                      "observed_named_peak_owned_bytes": 23552,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 4.482217274497385e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 9.749280485946003e-12,
                    "residual": 3.4468911716510493,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.6647413670137473e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 24082,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24797,
                        "record_sha256": "0c48e5d68ba54ff3241801930794bdb1924e7802a9dc36ae0869ecef90ba2c24"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.6817087437423451e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.8249066253364188e-12,
                    "residual": 0.64520192490382,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.261320032350714e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 48879,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28236,
                        "record_sha256": "c0409f9f0d736d27086b407d6febb8bf4b7ed192e0cc6b8a60695e7ac93ae636"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.8366554830750915e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 4.139751679456414e-13,
                    "residual": 0.14636232424860143,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.2931369970321425e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 77115,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28235,
                        "record_sha256": "a6be3ef4c09225dac1419fb4707c504aafab7309b650739af7ad14f88a2f58e2"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.3673595314700083e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 8.55107959916502e-14,
                    "residual": 0.030232631855177657,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.7996309584630615e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 105350,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "93a85319166bd40e919913089cb4424c47e9d2e1d06598e6948e4aa287b230cb"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.40128325341481e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.1442160869030438e-14,
                    "residual": 0.004045414770959391,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.459674810582674e-15,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 133587,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24780,
                        "record_sha256": "51f3a0b5f7f879ebf8f4bbe11532a364eb19f6d9ae1cdf147413b6ca0f66371c"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 5.445359979686015e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.00013815241229621225,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.9105095701119087e-15,
                    "linear_iterations": 5,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45432,
                      "full_inventory_evidence": {
                        "byte_offset": 158367,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 21340,
                        "record_sha256": "13faa4ed43306ed7f0e1946c33c9754dcf7f6105e5380586b2c6a65564d00330"
                      },
                      "observed_named_peak_owned_bytes": 23792,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.9105111314516838e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 1.8612399013991983e-07,
                    "step": 6
                  }
                ],
                "newton_strict": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.4113084310179934e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45192,
                      "full_inventory_evidence": {
                        "byte_offset": 179707,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24082,
                        "record_sha256": "8eb48320bbda59ca709455c27bb6a6d112bbc2bc2ad75e88fbc8aa0eaf59e399"
                      },
                      "observed_named_peak_owned_bytes": 23552,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 4.482217274497385e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 9.749280485946003e-12,
                    "residual": 3.4468911716510493,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.6647413670137473e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 203789,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24797,
                        "record_sha256": "0c48e5d68ba54ff3241801930794bdb1924e7802a9dc36ae0869ecef90ba2c24"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.6817087437423451e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.8249066253364188e-12,
                    "residual": 0.64520192490382,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.261320032350714e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 228586,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28236,
                        "record_sha256": "c0409f9f0d736d27086b407d6febb8bf4b7ed192e0cc6b8a60695e7ac93ae636"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.8366554830750915e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 4.139751679456414e-13,
                    "residual": 0.14636232424860143,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.2931369970321425e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 256822,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28235,
                        "record_sha256": "a6be3ef4c09225dac1419fb4707c504aafab7309b650739af7ad14f88a2f58e2"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.3673595314700083e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 8.55107959916502e-14,
                    "residual": 0.030232631855177657,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.7996309584630615e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 285057,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "93a85319166bd40e919913089cb4424c47e9d2e1d06598e6948e4aa287b230cb"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.40128325341481e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.1442160869030438e-14,
                    "residual": 0.004045414770959391,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.459674810582674e-15,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 313294,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24780,
                        "record_sha256": "51f3a0b5f7f879ebf8f4bbe11532a364eb19f6d9ae1cdf147413b6ca0f66371c"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 5.445359979686015e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.00013815241229621225,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.9105095701119087e-15,
                    "linear_iterations": 5,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45432,
                      "full_inventory_evidence": {
                        "byte_offset": 338074,
                        "file": "n31-point1-partial-linear.memory.jsonl",
                        "record_bytes": 21340,
                        "record_sha256": "13faa4ed43306ed7f0e1946c33c9754dcf7f6105e5380586b2c6a65564d00330"
                      },
                      "observed_named_peak_owned_bytes": 23792,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.9105111314516838e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 1.8612399013991983e-07,
                    "step": 6
                  }
                ],
                "reference_gradient": 2.4814822878920535,
                "sigma_estimate": 0.7470361785085515,
                "sigma_is_certified_bound": false,
                "state_error": 6.137312880127865e-13
              },
              "n": 31,
              "point": 1
            },
            {
              "field_file": "n31-point2.npz",
              "metrics": {
                "FD": [
                  {
                    "derivative": 8.094069482829092,
                    "residual_minus": 1.2396295099133047e-13,
                    "residual_plus": 1.3258089799429645e-13,
                    "step": 0.0001
                  },
                  {
                    "derivative": 8.08386684413298,
                    "residual_minus": 1.0142596766211358e-13,
                    "residual_plus": 1.4917774743361014e-13,
                    "step": 1e-05
                  },
                  {
                    "derivative": 8.083765271504895,
                    "residual_minus": 1.1294570079505993e-13,
                    "residual_plus": 8.86211841666863e-14,
                    "step": 1e-06
                  }
                ],
                "delta": 0.001,
                "gradient": 8.083764237873217,
                "gradient_error": 1.6619594589428743e-11,
                "identities": [
                  {
                    "adjoint_defect": 9.047204263314167e-16,
                    "approximate_adjoint_cross_term": 1.187444232421335e-12,
                    "approximate_cross_defect": 6.916968342402918e-16,
                    "direct_adjoint_residual": 7.166602782464677e-14,
                    "direct_tangent_residual": 7.414829148971316e-12,
                    "finite_reference_bound": 6.80861292724542e-07,
                    "scale": 1.0,
                    "tangent_defect": 6.9169868914899265e-16,
                    "tangent_error": 6.808591037397688e-07
                  },
                  {
                    "adjoint_defect": 5.35682882236796e-15,
                    "approximate_adjoint_cross_term": 1.2048584657263463e-22,
                    "approximate_cross_defect": 9.135486503902805e-16,
                    "direct_adjoint_residual": 7.166602782464677e-14,
                    "direct_tangent_residual": 7.414829148971316e-12,
                    "finite_reference_bound": 1.301020598929658e-12,
                    "scale": 1.0,
                    "tangent_defect": 9.13548650345246e-16,
                    "tangent_error": 8.877421281835486e-13
                  },
                  {
                    "adjoint_defect": 5.7785897254181585e-15,
                    "approximate_adjoint_cross_term": 1.1181756664117853e-29,
                    "approximate_cross_defect": 7.541388993844747e-15,
                    "direct_adjoint_residual": 7.166602782464677e-14,
                    "direct_tangent_residual": 7.414829148971316e-12,
                    "finite_reference_bound": 1.095857596024635e-12,
                    "scale": 1.0,
                    "tangent_defect": 7.541388993845352e-15,
                    "tangent_error": 1.1033989850181746e-12
                  }
                ],
                "lambda": 3.5110449324441495,
                "linear_statuses": [
                  {
                    "adjoint": {
                      "actual_true_residual": 1.50352552143952e-06,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.4564976738843184e-05,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 3.3020309549192592e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 0.0001,
                    "tangent": {
                      "actual_true_residual": 0.0007653465953071394,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 0.0013204177461701963,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.9640880445379673e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.6048854193211516e-11,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.4564976738843184e-09,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 3.3020309545012503e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-08,
                    "tangent": {
                      "actual_true_residual": 1.3266028572779217e-08,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.3204177461701963e-07,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.964087789413751e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.1082598165894655e-13,
                      "basis_columns": 2,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 52,
                        "factor_builds": 1,
                        "preconditioner": 25
                      },
                      "finite_candidate": true,
                      "iterations": 25,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.4564976738843182e-13,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 3.3020309545012503e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-12,
                    "tangent": {
                      "actual_true_residual": 9.168858731566331e-12,
                      "basis_columns": 9,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 17,
                        "factor_builds": 1,
                        "preconditioner": 8
                      },
                      "finite_candidate": true,
                      "iterations": 8,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.3204177461701964e-11,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.9640877894136697e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  }
                ],
                "loose_direct_gradient": 8.08376330926888,
                "loose_state_error": 3.2081881595757977e-09,
                "newton_loose": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.498222922191641e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45192,
                      "full_inventory_evidence": {
                        "byte_offset": 0,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24082,
                        "record_sha256": "172f35d51585444fe49204c8c1477757adcbae87b1c4aa5384a7d0f95239d21a"
                      },
                      "observed_named_peak_owned_bytes": 23552,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 4.509989066789495e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 9.774335425578737e-12,
                    "residual": 3.4557494305093117,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.7505174163781184e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 24082,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24797,
                        "record_sha256": "a503a0b3527fceb7d2d28a57eb40c171a1fd6c94bcd9cbd62c31031f742ecef9"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.7576297572651458e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.8459836954949788e-12,
                    "residual": 0.6526537945221511,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.6220709048157156e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 48879,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "1c6536f26eb34717ae6f15c82ed84102a486ce92043ea7e6f6c9e230852cde89"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 6.531450769098896e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 4.3438723016872625e-13,
                    "residual": 0.15357907805657398,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.0929045734039002e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 77116,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "f465c27042c6b30dff3f93b9c05d8da635cdc33355db512ed4d24f278b4f400d"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.7694815349080183e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.0384431550628083e-13,
                    "residual": 0.03671450984108326,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.1687821926400929e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 105353,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "b012d3414da83135a5a030a93f8da83eb2a62eaad58c1c0a97141656d504d121"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.554859559329362e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.3950755704192456e-14,
                    "residual": 0.008467870886488434,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.0763803590233077e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 133590,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28220,
                        "record_sha256": "641f58a5f830c310d631521fb7274f777162c9ec9fc7a71601c3a82c76f1d375"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.3321171072886616e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.0016218518297920828,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.700746504232317e-17,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 161810,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28220,
                        "record_sha256": "6aabe9e167e9d4ae348e1d2ae4d356a53483bbaee24782d46e7003cda387059e"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.745668466315533e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.000158968275345669,
                    "step": 6
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.671511278383515e-16,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 190030,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24780,
                        "record_sha256": "86ee5f25868423f7f9da1987f784e6180cd793af82507dce3ade32283771d3d4"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 5.675243223768982e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.3722861280660493e-06,
                    "step": 7
                  }
                ],
                "newton_strict": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.498222922191641e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45192,
                      "full_inventory_evidence": {
                        "byte_offset": 214810,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24082,
                        "record_sha256": "172f35d51585444fe49204c8c1477757adcbae87b1c4aa5384a7d0f95239d21a"
                      },
                      "observed_named_peak_owned_bytes": 23552,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 4.509989066789495e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 9.774335425578737e-12,
                    "residual": 3.4557494305093117,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.7505174163781184e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 238892,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24797,
                        "record_sha256": "a503a0b3527fceb7d2d28a57eb40c171a1fd6c94bcd9cbd62c31031f742ecef9"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.7576297572651458e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.8459836954949788e-12,
                    "residual": 0.6526537945221511,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.6220709048157156e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 263689,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "1c6536f26eb34717ae6f15c82ed84102a486ce92043ea7e6f6c9e230852cde89"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 6.531450769098896e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 4.3438723016872625e-13,
                    "residual": 0.15357907805657398,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.0929045734039002e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 291926,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "f465c27042c6b30dff3f93b9c05d8da635cdc33355db512ed4d24f278b4f400d"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.7694815349080183e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.0384431550628083e-13,
                    "residual": 0.03671450984108326,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.1687821926400929e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 320163,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28237,
                        "record_sha256": "b012d3414da83135a5a030a93f8da83eb2a62eaad58c1c0a97141656d504d121"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.554859559329362e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.3950755704192456e-14,
                    "residual": 0.008467870886488434,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 4.0763803590233077e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 348400,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28220,
                        "record_sha256": "641f58a5f830c310d631521fb7274f777162c9ec9fc7a71601c3a82c76f1d375"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.3321171072886616e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.0016218518297920828,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.700746504232317e-17,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45448,
                      "full_inventory_evidence": {
                        "byte_offset": 376620,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28220,
                        "record_sha256": "6aabe9e167e9d4ae348e1d2ae4d356a53483bbaee24782d46e7003cda387059e"
                      },
                      "observed_named_peak_owned_bytes": 23808,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.745668466315533e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.000158968275345669,
                    "step": 6
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.671511278383515e-16,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45440,
                      "full_inventory_evidence": {
                        "byte_offset": 404840,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24780,
                        "record_sha256": "86ee5f25868423f7f9da1987f784e6180cd793af82507dce3ade32283771d3d4"
                      },
                      "observed_named_peak_owned_bytes": 23800,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 5.675243223768982e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.3722861280660493e-06,
                    "step": 7
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 9.586659436382188e-15,
                    "linear_iterations": 4,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 992,
                        "new_Arnoldi_blocks_while_old_live": 16952,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 496,
                        "ordinary_elementwise_and_validation_temporary": 496,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 45424,
                      "full_inventory_evidence": {
                        "byte_offset": 429620,
                        "file": "n31-point2-partial-linear.memory.jsonl",
                        "record_bytes": 17900,
                        "record_sha256": "4dbae3948c80d42bddde7e26e8fbb92ff8b633deb1b441664e28be9b898354e6"
                      },
                      "observed_named_peak_owned_bytes": 23784,
                      "peak_low_part_elements": 93,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 9.586659368185887e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 5.614494320914661e-10,
                    "step": 8
                  }
                ],
                "reference_gradient": 8.083764237889836,
                "sigma_estimate": 0.24060549959358468,
                "sigma_is_certified_bound": false,
                "state_error": 5.728750807065808e-14
              },
              "n": 31,
              "point": 2
            },
            {
              "field_file": "n63-point0.npz",
              "metrics": {
                "FD": [
                  {
                    "derivative": 0.7346179209066772,
                    "residual_minus": 2.300104266577404e-13,
                    "residual_plus": 2.8172102307688396e-13,
                    "step": 0.0001
                  },
                  {
                    "derivative": 0.7346178216238729,
                    "residual_minus": 2.464106676230902e-13,
                    "residual_plus": 2.2620219255486355e-13,
                    "step": 1e-05
                  },
                  {
                    "derivative": 0.7346178213518684,
                    "residual_minus": 2.955648488973127e-13,
                    "residual_plus": 2.9516672336722925e-13,
                    "step": 1e-06
                  }
                ],
                "delta": 0.1,
                "gradient": 0.7346178205831437,
                "gradient_error": 3.6637359812630166e-15,
                "identities": [
                  {
                    "adjoint_defect": 1.2313118829546986e-17,
                    "approximate_adjoint_cross_term": 4.835467150036835e-13,
                    "approximate_cross_defect": 9.762052639965628e-18,
                    "direct_adjoint_residual": 1.756576053948206e-14,
                    "direct_tangent_residual": 4.509333028807842e-12,
                    "finite_reference_bound": 1.5423913977730397e-09,
                    "scale": 1.0,
                    "tangent_defect": 9.762056102136907e-18,
                    "tangent_error": 1.5423873000270652e-09
                  },
                  {
                    "adjoint_defect": 3.717407062660309e-18,
                    "approximate_adjoint_cross_term": 3.9332256095796785e-23,
                    "approximate_cross_defect": 3.055105764690787e-17,
                    "direct_adjoint_residual": 1.756576053948206e-14,
                    "direct_tangent_residual": 4.509333028807842e-12,
                    "finite_reference_bound": 2.1212661694026976e-15,
                    "scale": 1.0,
                    "tangent_defect": 3.055105764687671e-17,
                    "tangent_error": 1.9556905316805987e-15
                  },
                  {
                    "adjoint_defect": 1.5766420517497597e-17,
                    "approximate_adjoint_cross_term": -8.115139038754821e-31,
                    "approximate_cross_defect": 3.231080242200471e-17,
                    "direct_adjoint_residual": 1.756576053948206e-14,
                    "direct_tangent_residual": 4.509333028807842e-12,
                    "finite_reference_bound": 2.111035148416679e-15,
                    "scale": 1.0,
                    "tangent_defect": 3.231080242199564e-17,
                    "tangent_error": 2.078724345994673e-15
                  }
                ],
                "lambda": 3.4133843732325246,
                "linear_statuses": [
                  {
                    "adjoint": {
                      "actual_true_residual": 6.121403316206111e-06,
                      "basis_columns": 4,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 7,
                        "factor_builds": 1,
                        "preconditioner": 3
                      },
                      "finite_candidate": true,
                      "iterations": 3,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 8.267799882168309e-06,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 8.060902680288108e-13,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 0.0001,
                    "tangent": {
                      "actual_true_residual": 5.000772111666269e-05,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 0.0015575106157456893,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.489280214710304e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 8.764992387969539e-11,
                      "basis_columns": 6,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 11,
                        "factor_builds": 1,
                        "preconditioner": 5
                      },
                      "finite_candidate": true,
                      "iterations": 5,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 8.267799882168309e-10,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 8.060902827678613e-13,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-08,
                    "tangent": {
                      "actual_true_residual": 6.345324114371807e-10,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.5575106157456893e-07,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.489280210625646e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 2.941752942846093e-14,
                      "basis_columns": 8,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 15,
                        "factor_builds": 1,
                        "preconditioner": 7
                      },
                      "finite_candidate": true,
                      "iterations": 7,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 8.267799882168309e-14,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 8.060902827678636e-13,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-12,
                    "tangent": {
                      "actual_true_residual": 5.8104912402320904e-12,
                      "basis_columns": 8,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 15,
                        "factor_builds": 1,
                        "preconditioner": 7
                      },
                      "finite_candidate": true,
                      "iterations": 7,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.557510615745689e-11,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.4892802106256457e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  }
                ],
                "loose_direct_gradient": 0.7346178193248653,
                "loose_state_error": 4.6444137424828114e-10,
                "newton_loose": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 8.219185912719633e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78472,
                      "full_inventory_evidence": {
                        "byte_offset": 0,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24108,
                        "record_sha256": "eab053162aea046ac87e485063345d5380b7c992be7446ff8d42129450982ff9"
                      },
                      "observed_named_peak_owned_bytes": 42240,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.429480115855717e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.3546449270971006e-11,
                    "residual": 3.3866123177427503,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.4543632140346061e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 24108,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24821,
                        "record_sha256": "10556e1761bb40f55664e4a39689d6cf4e03ac3f858226576b401b07eb0d85a8"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.5331991792228722e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.301511315053641e-12,
                    "residual": 0.5753778287634103,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 7.70871177669874e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 48929,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28264,
                        "record_sha256": "22a213da1da1d8b59f0265ecd9bf5b9be1839693fb8bf75efca651a83a69ce05"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.2969507635578485e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 3.673824460255822e-13,
                    "residual": 0.09184561150639553,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 6.210185645004652e-17,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 77193,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28265,
                        "record_sha256": "fa1f4694ffcb2fbe4cdd21a63c543548daf894fc61fcc49569015554372874c9"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.343190743065457e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.2685479955548835e-14,
                    "residual": 0.005671369988887209,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.922432156504746e-16,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 105458,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24805,
                        "record_sha256": "98fe30fba8b75871e8ef8ccac733b3bc7815fca96bbf96da1d07a26ba802e620"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.9615100615218486e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.8736802772612647e-05,
                    "step": 4
                  }
                ],
                "newton_strict": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 8.219185912719633e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78472,
                      "full_inventory_evidence": {
                        "byte_offset": 130263,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24108,
                        "record_sha256": "eab053162aea046ac87e485063345d5380b7c992be7446ff8d42129450982ff9"
                      },
                      "observed_named_peak_owned_bytes": 42240,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.429480115855717e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.3546449270971006e-11,
                    "residual": 3.3866123177427503,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.4543632140346061e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 154371,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24821,
                        "record_sha256": "10556e1761bb40f55664e4a39689d6cf4e03ac3f858226576b401b07eb0d85a8"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.5331991792228722e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.301511315053641e-12,
                    "residual": 0.5753778287634103,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 7.70871177669874e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 179192,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28264,
                        "record_sha256": "22a213da1da1d8b59f0265ecd9bf5b9be1839693fb8bf75efca651a83a69ce05"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.2969507635578485e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 3.673824460255822e-13,
                    "residual": 0.09184561150639553,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 6.210185645004652e-17,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 207456,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 28265,
                        "record_sha256": "fa1f4694ffcb2fbe4cdd21a63c543548daf894fc61fcc49569015554372874c9"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.343190743065457e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.2685479955548835e-14,
                    "residual": 0.005671369988887209,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.922432156504746e-16,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 235721,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 24805,
                        "record_sha256": "98fe30fba8b75871e8ef8ccac733b3bc7815fca96bbf96da1d07a26ba802e620"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.9615100615218486e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.8736802772612647e-05,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 8.017524935659697e-16,
                    "linear_iterations": 4,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78960,
                      "full_inventory_evidence": {
                        "byte_offset": 260526,
                        "file": "n63-point0-partial-linear.memory.jsonl",
                        "record_bytes": 17919,
                        "record_sha256": "28f91dd19aa5877a6c148f66989ba6efef396300b0a074d943fc65b83c76bd4e"
                      },
                      "observed_named_peak_owned_bytes": 42728,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 8.0175250621864e-16,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 7.528573256622231e-10,
                    "step": 5
                  }
                ],
                "reference_gradient": 0.7346178205831474,
                "sigma_estimate": 2.238009628639702,
                "sigma_is_certified_bound": false,
                "state_error": 1.4432899320127035e-15
              },
              "n": 63,
              "point": 0
            },
            {
              "field_file": "n63-point1.npz",
              "metrics": {
                "FD": [
                  {
                    "derivative": 2.482153116948327,
                    "residual_minus": 5.636597594464901e-13,
                    "residual_plus": 5.459392892178184e-13,
                    "step": 0.0001
                  },
                  {
                    "derivative": 2.4821210568737317,
                    "residual_minus": 4.746233003665071e-13,
                    "residual_plus": 5.632984108169115e-13,
                    "step": 1e-05
                  },
                  {
                    "derivative": 2.482120749880412,
                    "residual_minus": 6.343533546232685e-13,
                    "residual_plus": 5.594032368587362e-13,
                    "step": 1e-06
                  }
                ],
                "delta": 0.01,
                "gradient": 2.4821207337030584,
                "gradient_error": 1.8879564578355712e-11,
                "identities": [
                  {
                    "adjoint_defect": 3.951346224176746e-16,
                    "approximate_adjoint_cross_term": 6.414246418233383e-14,
                    "approximate_cross_defect": 1.0526496156932158e-16,
                    "direct_adjoint_residual": 8.269205722585069e-14,
                    "direct_tangent_residual": 1.6655025974238105e-11,
                    "finite_reference_bound": 6.072447569016435e-08,
                    "scale": 1.0,
                    "tangent_defect": 1.0526486093917004e-16,
                    "tangent_error": 6.072447558489949e-08
                  },
                  {
                    "adjoint_defect": 3.264327873249825e-16,
                    "approximate_adjoint_cross_term": 3.20167375557031e-21,
                    "approximate_cross_defect": 3.6457743335813884e-16,
                    "direct_adjoint_residual": 8.269205722585069e-14,
                    "direct_tangent_residual": 1.6655025974238105e-11,
                    "finite_reference_bound": 1.9655336446869284e-13,
                    "scale": 1.0,
                    "tangent_defect": 3.6457743336922075e-16,
                    "tangent_error": 1.9618878703532362e-13
                  },
                  {
                    "adjoint_defect": 1.6057823633818919e-16,
                    "approximate_adjoint_cross_term": -7.061655961028111e-29,
                    "approximate_cross_defect": 1.0497746152884167e-16,
                    "direct_adjoint_residual": 8.269205722585069e-14,
                    "direct_tangent_residual": 1.6655025974238105e-11,
                    "finite_reference_bound": 1.781987979081865e-13,
                    "scale": 1.0,
                    "tangent_defect": 1.0497746152896788e-16,
                    "tangent_error": 1.772337873718104e-13
                  }
                ],
                "lambda": 3.5033843732325245,
                "linear_statuses": [
                  {
                    "adjoint": {
                      "actual_true_residual": 2.4200668160393085e-07,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 9.790469373235692e-06,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.8581881910943846e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 0.0001,
                    "tangent": {
                      "actual_true_residual": 0.00030792017923775137,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 0.0017854099478213095,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 5.145199929143028e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 8.76137437143748e-10,
                      "basis_columns": 6,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 11,
                        "factor_builds": 1,
                        "preconditioner": 5
                      },
                      "finite_candidate": true,
                      "iterations": 5,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 9.790469373235693e-10,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.8581881909460826e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-08,
                    "tangent": {
                      "actual_true_residual": 5.261765027228479e-09,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.7854099478213094e-07,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 5.145199793742707e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 8.855865096498283e-14,
                      "basis_columns": 9,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 17,
                        "factor_builds": 1,
                        "preconditioner": 8
                      },
                      "finite_candidate": true,
                      "iterations": 8,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 9.790469373235692e-14,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 2.858188190946172e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-12,
                    "tangent": {
                      "actual_true_residual": 1.501416648364284e-11,
                      "basis_columns": 9,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 17,
                        "factor_builds": 1,
                        "preconditioner": 8
                      },
                      "finite_candidate": true,
                      "iterations": 8,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.7854099478213093e-11,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 5.145199793742664e-10,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  }
                ],
                "loose_direct_gradient": 2.482120733702886,
                "loose_state_error": 6.632472349110685e-13,
                "newton_loose": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.0017968897703742e-11,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78472,
                      "full_inventory_evidence": {
                        "byte_offset": 0,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24108,
                        "record_sha256": "2f3402b54b0d570e8969ed27d385a2aa569bff5949de1eb94df0adf8c82a7e1c"
                      },
                      "observed_named_peak_owned_bytes": 42240,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.0244464705966816e-11,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.3903625697964726e-11,
                    "residual": 3.4759064244911824,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.378346302175603e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 24108,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24822,
                        "record_sha256": "72b272cd42cd897bf738a2cbbfd82afbb2508902c3b422fbb52f24701e6aa9a7"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.4714034063001926e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.5833056995979924e-12,
                    "residual": 0.6458264248994982,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.105649793509837e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 48930,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28264,
                        "record_sha256": "817c442b82c236289777215a4f5168cc3389f659f8a6cf144f676943b82d0032"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.307620660607861e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 5.860135766762376e-13,
                    "residual": 0.14650339416905933,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.7169902097122086e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 77194,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28266,
                        "record_sha256": "79f9877980d03600ac874d0acba440cb71404c171d4debabc539d96c560edbf3"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 1.3493210900345466e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.2105429647686574e-13,
                    "residual": 0.030263574119216437,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.697576679290119e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 105460,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28266,
                        "record_sha256": "996cfd12b9594f16baafb644d542fc7409ad982f4d6d2c364f8418e2fd5dcd4c"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 1.668318532850071e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.6202314634991528e-14,
                    "residual": 0.004050578658747881,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 7.226835369159336e-15,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 133726,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24805,
                        "record_sha256": "eef6a39a4a05fad8c0ee5bb35f15dc610b6c76e4d42732fe69cec9de07439be0"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 7.261628460537747e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.00013842625705583596,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.951264051419561e-15,
                    "linear_iterations": 5,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78968,
                      "full_inventory_evidence": {
                        "byte_offset": 158531,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 21362,
                        "record_sha256": "45715c4f1cebcc152f5f031c39bdc9c0bd5029afd9166c8ef7aac9a2bac04695"
                      },
                      "observed_named_peak_owned_bytes": 42736,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.951264337264451e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 1.8677581477079592e-07,
                    "step": 6
                  }
                ],
                "newton_strict": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.0017968897703742e-11,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78472,
                      "full_inventory_evidence": {
                        "byte_offset": 179893,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24108,
                        "record_sha256": "2f3402b54b0d570e8969ed27d385a2aa569bff5949de1eb94df0adf8c82a7e1c"
                      },
                      "observed_named_peak_owned_bytes": 42240,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.0244464705966816e-11,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.3903625697964726e-11,
                    "residual": 3.4759064244911824,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.378346302175603e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 204001,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24822,
                        "record_sha256": "72b272cd42cd897bf738a2cbbfd82afbb2508902c3b422fbb52f24701e6aa9a7"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.4714034063001926e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.5833056995979924e-12,
                    "residual": 0.6458264248994982,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.105649793509837e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 228823,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28264,
                        "record_sha256": "817c442b82c236289777215a4f5168cc3389f659f8a6cf144f676943b82d0032"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.307620660607861e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 5.860135766762376e-13,
                    "residual": 0.14650339416905933,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.7169902097122086e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 257087,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28266,
                        "record_sha256": "79f9877980d03600ac874d0acba440cb71404c171d4debabc539d96c560edbf3"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 1.3493210900345466e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.2105429647686574e-13,
                    "residual": 0.030263574119216437,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.697576679290119e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 285353,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 28266,
                        "record_sha256": "996cfd12b9594f16baafb644d542fc7409ad982f4d6d2c364f8418e2fd5dcd4c"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 1.668318532850071e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.6202314634991528e-14,
                    "residual": 0.004050578658747881,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 7.226835369159336e-15,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 313619,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 24805,
                        "record_sha256": "eef6a39a4a05fad8c0ee5bb35f15dc610b6c76e4d42732fe69cec9de07439be0"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 7.261628460537747e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.00013842625705583596,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.951264051419561e-15,
                    "linear_iterations": 5,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78968,
                      "full_inventory_evidence": {
                        "byte_offset": 338424,
                        "file": "n63-point1-partial-linear.memory.jsonl",
                        "record_bytes": 21362,
                        "record_sha256": "45715c4f1cebcc152f5f031c39bdc9c0bd5029afd9166c8ef7aac9a2bac04695"
                      },
                      "observed_named_peak_owned_bytes": 42736,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 3.951264337264451e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 1.8677581477079592e-07,
                    "step": 6
                  }
                ],
                "reference_gradient": 2.482120733721938,
                "sigma_estimate": 0.7474065564165358,
                "sigma_is_certified_bound": false,
                "state_error": 6.632472349110685e-13
              },
              "n": 63,
              "point": 1
            },
            {
              "field_file": "n63-point2.npz",
              "metrics": {
                "FD": [
                  {
                    "derivative": 8.095918960296933,
                    "residual_minus": 5.317883369121872e-13,
                    "residual_plus": 4.1280628649113284e-13,
                    "step": 0.0001
                  },
                  {
                    "derivative": 8.08571412772019,
                    "residual_minus": 3.5222685453009966e-13,
                    "residual_plus": 4.1681704814918176e-13,
                    "step": 1e-05
                  },
                  {
                    "derivative": 8.085612523633934,
                    "residual_minus": 4.0511906198163277e-13,
                    "residual_plus": 4.2630346533085923e-13,
                    "step": 1e-06
                  }
                ],
                "delta": 0.001,
                "gradient": 8.085611500124772,
                "gradient_error": 1.7150725284409418e-11,
                "identities": [
                  {
                    "adjoint_defect": 3.991524607180023e-15,
                    "approximate_adjoint_cross_term": 1.0555125904607897e-12,
                    "approximate_cross_defect": 1.9630748443691602e-15,
                    "direct_adjoint_residual": 3.3075896862479433e-13,
                    "direct_tangent_residual": 4.126527328266905e-11,
                    "finite_reference_bound": 8.848433336144068e-07,
                    "scale": 1.0,
                    "tangent_defect": 1.963074998905724e-15,
                    "tangent_error": 8.848396544223014e-07
                  },
                  {
                    "adjoint_defect": 2.0785749433243073e-15,
                    "approximate_adjoint_cross_term": 9.578273220073326e-23,
                    "approximate_cross_defect": 4.308131487863641e-15,
                    "direct_adjoint_residual": 3.3075896862479433e-13,
                    "direct_tangent_residual": 4.126527328266905e-11,
                    "finite_reference_bound": 2.1779174349866943e-12,
                    "scale": 1.0,
                    "tangent_defect": 4.3081314879888494e-15,
                    "tangent_error": 1.4950030836213329e-12
                  },
                  {
                    "adjoint_defect": 2.8599943634936135e-15,
                    "approximate_adjoint_cross_term": 5.3374129513504415e-28,
                    "approximate_cross_defect": 5.1967255279352484e-15,
                    "direct_adjoint_residual": 3.3075896862479433e-13,
                    "direct_tangent_residual": 4.126527328266905e-11,
                    "finite_reference_bound": 1.8400705005220125e-12,
                    "scale": 1.0,
                    "tangent_defect": 5.196725527936056e-15,
                    "tangent_error": 1.84235487510194e-12
                  }
                ],
                "lambda": 3.512384373232525,
                "linear_statuses": [
                  {
                    "adjoint": {
                      "actual_true_residual": 1.0323526909849407e-06,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.030155392331546e-05,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 9.337310141379022e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 0.0001,
                    "tangent": {
                      "actual_true_residual": 0.001189534053549362,
                      "basis_columns": 5,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 9,
                        "factor_builds": 1,
                        "preconditioner": 4
                      },
                      "finite_candidate": true,
                      "iterations": 4,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 0.0018706204670011688,
                      "requested_rtol": 0.0001,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.6766988759971022e-09,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.063850066485005e-11,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.0301553923315459e-09,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 9.337310140188673e-12,
                      "target_met": true,
                      "termination_reason": "target_met"
                    },
                    "requested_rtol": 1e-08,
                    "tangent": {
                      "actual_true_residual": 2.2195528085371105e-08,
                      "basis_columns": 7,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 13,
                        "factor_builds": 1,
                        "preconditioner": 6
                      },
                      "finite_candidate": true,
                      "iterations": 6,
                      "passed": true,
                      "raw_solver_passed": true,
                      "requested_absolute_target": 1.8706204670011688e-07,
                      "requested_rtol": 1e-08,
                      "roundoff_diagnostic": "TARGET_MET",
                      "roundoff_scale_estimate": 1.6766986884678396e-09,
                      "target_met": true,
                      "termination_reason": "target_met"
                    }
                  },
                  {
                    "adjoint": {
                      "actual_true_residual": 1.8346431389252223e-13,
                      "basis_columns": 25,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 245,
                        "factor_builds": 1,
                        "preconditioner": 120
                      },
                      "finite_candidate": true,
                      "iterations": 120,
                      "passed": false,
                      "raw_solver_passed": false,
                      "requested_absolute_target": 1.030155392331546e-13,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "UNMET_ROUNDOFF_SCALE_CONSISTENT",
                      "roundoff_scale_estimate": 9.337310140188669e-12,
                      "target_met": false,
                      "termination_reason": "maximum_iterations"
                    },
                    "requested_rtol": 1e-12,
                    "tangent": {
                      "actual_true_residual": 3.148888665103548e-11,
                      "basis_columns": 25,
                      "cause_proven": false,
                      "counts": {
                        "Jv": 245,
                        "factor_builds": 1,
                        "preconditioner": 120
                      },
                      "finite_candidate": true,
                      "iterations": 120,
                      "passed": false,
                      "raw_solver_passed": false,
                      "requested_absolute_target": 1.8706204670011687e-11,
                      "requested_rtol": 1e-12,
                      "roundoff_diagnostic": "UNMET_ROUNDOFF_SCALE_CONSISTENT",
                      "roundoff_scale_estimate": 1.6766986884677655e-09,
                      "target_met": false,
                      "termination_reason": "maximum_iterations"
                    }
                  }
                ],
                "loose_direct_gradient": 8.085610567765606,
                "loose_state_error": 3.219903899065457e-09,
                "newton_loose": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.0215993621812512e-11,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78472,
                      "full_inventory_evidence": {
                        "byte_offset": 0,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24106,
                        "record_sha256": "ed9f83888f00e0de8321dcb025b73f5d45693a9a2cc1d40669c66d2f07bdd503"
                      },
                      "observed_named_peak_owned_bytes": 42240,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.0470551750067106e-11,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.39393433406641e-11,
                    "residual": 3.4848358351660242,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.4997003850888297e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 24106,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24823,
                        "record_sha256": "f3315ed39776c51ff0510c33b8a00e5af09f9cb8cb7e700af5791357cf475717"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 2.651172202455383e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.6131284537018414e-12,
                    "residual": 0.6532821134254604,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.643024216884326e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 48929,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28264,
                        "record_sha256": "4272c95e15c3d702695f01ec447d9831e60be11a4e02f04d70e4f2dfbe2ae12c"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.3701389965361973e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 6.148948003110334e-13,
                    "residual": 0.15372370007775835,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.7867764017039965e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 77193,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28263,
                        "record_sha256": "a57b48265d53ba123e6b910a214e3539de86c54cae8b08fd617460f58d253eca"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 9.62099566960316e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.46995439947143e-13,
                    "residual": 0.03674885998678575,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.5265764696150734e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 105456,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28266,
                        "record_sha256": "7404005893ff0eb1a9bb925f92aab68f83da95491228d1f7b8e99f92ff04af8a"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 8.230268059296276e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 3.3904071030174294e-14,
                    "residual": 0.008476017757543574,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.419635688719881e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 133722,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28249,
                        "record_sha256": "a141f951936d14fd388636daf6d05c35aa9df4bd4bf8f8818fe28e37f14b3d31"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 1.639857963369111e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.001623595804318601,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.4448779332169646e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 161971,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28248,
                        "record_sha256": "cde78aa3b12a3d5fa664b5e51a1101f7de007a1ea8bea5c294a13e36b04eba60"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.402255313630915e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.00015919854440260607,
                    "step": 6
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.5348419604728734e-15,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 190219,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24805,
                        "record_sha256": "9f03d74dffd6fc3cf6bc8b8d607c57af573ef9e161fc1a54ff19f8f7a40188c0"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.5351143475022431e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.3779322403841597e-06,
                    "step": 7
                  }
                ],
                "newton_strict": [
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.0215993621812512e-11,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78472,
                      "full_inventory_evidence": {
                        "byte_offset": 215024,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24106,
                        "record_sha256": "ed9f83888f00e0de8321dcb025b73f5d45693a9a2cc1d40669c66d2f07bdd503"
                      },
                      "observed_named_peak_owned_bytes": 42240,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.0470551750067106e-11,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.39393433406641e-11,
                    "residual": 3.4848358351660242,
                    "step": 0
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.4997003850888297e-12,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 239130,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24823,
                        "record_sha256": "f3315ed39776c51ff0510c33b8a00e5af09f9cb8cb7e700af5791357cf475717"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 2.651172202455383e-12,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 2.6131284537018414e-12,
                    "residual": 0.6532821134254604,
                    "step": 1
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 3.643024216884326e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 263953,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28264,
                        "record_sha256": "4272c95e15c3d702695f01ec447d9831e60be11a4e02f04d70e4f2dfbe2ae12c"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.3701389965361973e-13,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 6.148948003110334e-13,
                    "residual": 0.15372370007775835,
                    "step": 2
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.7867764017039965e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 292217,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28263,
                        "record_sha256": "a57b48265d53ba123e6b910a214e3539de86c54cae8b08fd617460f58d253eca"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 9.62099566960316e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1.46995439947143e-13,
                    "residual": 0.03674885998678575,
                    "step": 3
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.5265764696150734e-15,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 320480,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28266,
                        "record_sha256": "7404005893ff0eb1a9bb925f92aab68f83da95491228d1f7b8e99f92ff04af8a"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 8.230268059296276e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 3.3904071030174294e-14,
                    "residual": 0.008476017757543574,
                    "step": 4
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 5.419635688719881e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 348746,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28249,
                        "record_sha256": "a141f951936d14fd388636daf6d05c35aa9df4bd4bf8f8818fe28e37f14b3d31"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": false,
                    "linear_projected_true_residual": 1.639857963369111e-14,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.001623595804318601,
                    "step": 5
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.4448779332169646e-16,
                    "linear_iterations": 7,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78984,
                      "full_inventory_evidence": {
                        "byte_offset": 376995,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 28248,
                        "record_sha256": "cde78aa3b12a3d5fa664b5e51a1101f7de007a1ea8bea5c294a13e36b04eba60"
                      },
                      "observed_named_peak_owned_bytes": 42752,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.402255313630915e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 0.00015919854440260607,
                    "step": 6
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 1.5348419604728734e-15,
                    "linear_iterations": 6,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78976,
                      "full_inventory_evidence": {
                        "byte_offset": 405243,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 24805,
                        "record_sha256": "9f03d74dffd6fc3cf6bc8b8d607c57af573ef9e161fc1a54ff19f8f7a40188c0"
                      },
                      "observed_named_peak_owned_bytes": 42744,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 1.5351143475022431e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 2.3779322403841597e-06,
                    "step": 7
                  },
                  {
                    "accepted": true,
                    "alpha": 1.0,
                    "linear_expanded_true_residual": 2.016469171692947e-15,
                    "linear_iterations": 5,
                    "linear_memory": {
                      "allowances_bytes": {
                        "direction_exp_diagonal_output_copy_family": 2016,
                        "new_Arnoldi_blocks_while_old_live": 29496,
                        "new_Givens_vectors_while_old_live": 584,
                        "new_backsolve_y_while_old_live": 192,
                        "new_restart_base_hi_lo_while_old_live": 1008,
                        "ordinary_elementwise_and_validation_temporary": 1008,
                        "returned_true_and_QR_history_arrays": 1928
                      },
                      "conservative_named_numeric_storage_upper_bytes": 78968,
                      "full_inventory_evidence": {
                        "byte_offset": 430048,
                        "file": "n63-point2-partial-linear.memory.jsonl",
                        "record_bytes": 21362,
                        "record_sha256": "852b7531dc3c02e674586bbd593729ae05efb1352704c691b3f32322e3382630"
                      },
                      "observed_named_peak_owned_bytes": 42736,
                      "peak_low_part_elements": 189,
                      "scope": "Observed named arrays and separately summed conservative numeric-storage allowance,not measuredfullpeak/Python/I/O/allocator/RSS. Old+new blocks andmultiplelowparts explicitlylisted; not subject to62state40n gate."
                    },
                    "linear_projected_target_met": true,
                    "linear_projected_true_residual": 2.0164687369338014e-15,
                    "linear_representation": "state_expanded_hi_plus_lo",
                    "linear_requested_target": 1e-14,
                    "residual": 5.638586600583426e-10,
                    "step": 8
                  }
                ],
                "reference_gradient": 8.085611500107621,
                "sigma_estimate": 0.24072361062280834,
                "sigma_is_certified_bound": false,
                "state_error": 5.906386491005833e-14
              },
              "n": 63,
              "point": 2
            }
          ]
        },
        "method_ids": [
          "adjoint",
          "gmres",
          "centered-difference",
          "newton"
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
        "problem_id": "bratu-fold-sensitivity",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-adjoint/#bratu-fold-sensitivity",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-adjoint/#bratu-fold-sensitivity"
        },
        "references": [
          {
            "accessed_on": "2026-11-24",
            "id": "cvodes-adjoint",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "official-documentation-selected-sections",
            "review_scope": "Skeleton forward/backward tolerance and solver setup; Nd checkpoint spacing/interpolation; selected sections only. Our fixed-step discrete transpose/replay is not CVODES interpolation-based ASA or an optimal schedule.",
            "role": "selected-primary-method-or-equation",
            "title": "SUNDIALS CVODES adjoint usage",
            "url": "https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "jax-vjp",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "official-documentation-selected-API",
            "review_scope": "Reverse-mode cotangent map definition and input/output shapes. Terminology only; no JAX implementation, library-equivalence or framework execution claim.",
            "role": "terminology-only",
            "title": "JAX vjp API",
            "url": "https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "decimal",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "official-documentation-selected-API",
            "review_scope": "Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle.",
            "role": "selected-primary-method-or-equation",
            "title": "Python3.12.16 decimal documentation",
            "url": "https://docs.python.org/3.12/library/decimal.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "arclength",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "author-paper-selected-equations",
            "review_scope": "Section2.1 implicit sensitivity and2.2 simple-fold definition/arclength equations, printed265–267. Full proofs/experiments not audited; no reference table copied. Continuation already exists in56.",
            "role": "selected-primary-method-or-equation",
            "title": "Dickson,Kelley,Ipsen,Kevrekidis:Condition Estimates for Pseudo-Arclength Continuation",
            "url": "https://ipsen.math.ncsu.edu/ps/sinum65438.pdf"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "bratu-family",
            "review": {
              "en": "Selected scope only. Access date is not publication year. Numerical oracle qualification is recorded separately.",
              "ja": "選択部分のみを確認。閲覧日は出版年ではありません。独立数値参照の資格は別途記録します。"
            },
            "review_level": "author-teaching-source-selected-equation",
            "review_scope": "Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state.",
            "role": "selected-primary-method-or-equation",
            "title": "Author-hosted INF5620 nonlinear exercises,Problem8,Eq52",
            "url": "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html"
          },
          {
            "accessed_on": "2026-11-24",
            "id": "python312-sumprod",
            "review": {
              "en": "Selectedofficial math.sumprod API read;accessdate is notpublicationyear,no globalcorrectrounding claim.",
              "ja": "math.sumprodの公式API選択箇所を確認。閲覧日は出版年ではなく、一般の正丸め保証ではありません。"
            },
            "review_level": "official-selected-API",
            "review_scope": "Selected math.sumprod definition,matching-length error,added-in3.12 and builtinfloat/mixedfloat intermediate arithmetic semantics only. No full CPython C implementation audit by this author. Documented extended intermediate precision; no wholeCPython audit or universal correctrounding claim.",
            "role": "algorithm-precision-contract",
            "title": "Python3.12.16 math documentation,math.sumprod",
            "url": "https://docs.python.org/3.12/library/math.html#math.sumprod"
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-adjoint-2026-11-24",
            "bytes": 2228071,
            "file": "atlas-adjoint-2026-11-24.zip",
            "sha256": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/operators.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/krylov.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/newton.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/fold_study.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/references/modal_decimal.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/references/shooting_decimal.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/references/linear_oracle.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/balanced_operator.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/state_linear.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/state_expansion.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/state_krylov.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/state_jacobian.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/time_adjoint.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/distributed.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/io_contract.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/qualify_references.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/tests/conftest.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/source-manifest.json",
          "passed_tests": 32,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/tests/test_distributed.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/tests/test_fold.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/tests/test_time.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/verification.json"
        },
        "review_level": "selected-primary-reading-and-authored-derivations-awaiting-numerical-qualification",
        "scope": {
          "en": "These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems.",
          "ja": "共通22実行例の台帳とは別に管理する追加検証集です。配布ZIPを独立展開し、各グループの全固定入力と検査を実行した記録を示します。設定・手法・刻み幅の違いを独立した物理問題の数には加算しません。"
        },
        "sequence": 63,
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
          "en": "At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.",
          "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
        },
        "title": {
          "en": "Bratu sensitivity near the discrete fold",
          "ja": "離散fold近傍のBratu感度"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/",
        "validation": {
          "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Fullownership evidence is in the JSONL file/byteoffset/recordSHA referenced by each linear_memory summary;only compact summaries enter case metrics.",
          "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。 所有配列の全詳細はrecordsのlinear_memory内のfile/byteoffset/recordSHAからJSONLへ辿れ、本文には要約だけを表示します。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000013",
      "NMA-S-000018",
      "nma-method-adjoint",
      "nma-method-centered-difference",
      "nma-method-gmres",
      "nma-method-newton"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/111",
        "record_sha256": "bb84c31409adf6d8227a5605a6c1c60c5af70004a4c206cc759d7ad010f572eb",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-adjoint/#bratu-fold-sensitivity",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-adjoint/#bratu-fold-sensitivity"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. 31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.",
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
      "title": "Bratu sensitivity near the discrete fold",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000014"
    },
    "coverage": "Resource metadata for case bratu-fold-sensitivity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000014.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000014-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. 31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.",
        "keywords": [
          "case",
          "bratu-fold-sensitivity",
          "離散fold近傍のBratu感度",
          "Bratu sensitivity near the discrete fold",
          "adjoint",
          "gmres",
          "centered-difference",
          "newton",
          "NMA-C-000014"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Bratu sensitivity near the discrete fold",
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
  "id": "NMA-C-000014",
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
    "bratu-fold-sensitivity",
    "離散fold近傍のBratu感度",
    "Bratu sensitivity near the discrete fold",
    "adjoint",
    "gmres",
    "centered-difference",
    "newton",
    "NMA-C-000014"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Bratu sensitivity near the discrete fold",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000014",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000013",
      "target_label": "Bratu sensitivity near the discrete fold",
      "type": "references"
    },
    {
      "target": "NMA-S-000018",
      "target_label": "Adjoints through time steps, folds and distributed coefficients",
      "type": "references"
    },
    {
      "target": "nma-method-adjoint",
      "target_label": "Implicit differentiation and adjoint methods",
      "type": "references"
    },
    {
      "target": "nma-method-centered-difference",
      "target_label": "Centered spatial difference",
      "type": "references"
    },
    {
      "target": "nma-method-gmres",
      "target_label": "Restarted GMRES",
      "type": "references"
    },
    {
      "target": "nma-method-newton",
      "target_label": "Armijo-damped Newton",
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

# Bratu sensitivity near the discrete fold

Metadata record describing an atlas case resource. At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. 31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.

## Identity and scope

- Card ID: NMA-C-000014
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/111
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

離散fold近傍のBratu感度

離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000013 — Bratu sensitivity near the discrete fold
- NMA-S-000018 — Adjoints through time steps, folds and distributed coefficients
- nma-method-adjoint — Implicit differentiation and adjoint methods
- nma-method-centered-difference — Centered spatial difference
- nma-method-gmres — Restarted GMRES
- nma-method-newton — Armijo-damped Newton
