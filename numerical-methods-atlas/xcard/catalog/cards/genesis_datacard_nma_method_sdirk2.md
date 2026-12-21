---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A two-stage second-order implicit Runge–Kutta method for stiff ODE decay. The release uses stiffly accurate L-stable SDIRK with γ=1−1/√2 and Newton stage solves; a separate wrapper adds step-doubling local-error control. Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA. L-stability concerns the linear test equation with accurate stage solves; it guarantees neither large-step accuracy, nonlinear convergence nor positivity. A Newton failure raises in the fixed version and rejects a trial in the adaptive wrapper. Adaptivity uses step doubling, not an embedded pair; rtol/atol control a local error scale, not a guaranteed final global error. General DAEs, mass matrices and events are not implemented. The preceding limitations describe earlier editions. This additional release: Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
      "ja": "硬い常微分方程式の減衰を扱う2段2次の陰的Runge–Kutta法。公開版はγ=1−1/√2のstiffly accurateなL安定SDIRKで、各段階にNewton法を用い、別のラッパーでステップ倍化による局所誤差制御を行う。 追加固定例：Robertson反応系の初期剛性と実誤差、van der Polの短時間剛性遷移。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "sdirk2",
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
      "en": "L-stable SDIRK2",
      "ja": "L安定なSDIRK2"
    },
    "original_metadata_description": {
      "en": "A two-stage second-order implicit Runge–Kutta method for stiff ODE decay. The release uses stiffly accurate L-stable SDIRK with γ=1−1/√2 and Newton stage solves; a separate wrapper adds step-doubling local-error control. Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA.",
      "ja": "硬い常微分方程式の減衰を扱う2段2次の陰的Runge–Kutta法。公開版はγ=1−1/√2のstiffly accurateなL安定SDIRKで、各段階にNewton法を用い、別のラッパーでステップ倍化による局所誤差制御を行う。 追加固定例：Robertson反応系の初期剛性と実誤差、van der Polの短時間剛性遷移。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似。"
    },
    "records": [
      {
        "aliases": [
          "SDIRK2法",
          "2次SDIRK",
          "L-stable SDIRK2"
        ],
        "assumptions": [
          "The target is an ODE y'=f(t,y) represented by a real one-dimensional array, with a consistent Jacobian ∂f/∂y supplied by the caller.",
          "A=[[γ,0],[1−γ,γ]], b=(1−γ,γ), c=(γ,1), and γ=1−1/√2. This stiffly accurate form returns the last stage.",
          "With exact stage solves, R(z)=[1+(1−2γ)z]/(1−γz)^2. This γ gives A-stability and R→0 as |z|→∞ in the left half-plane.",
          "Newton convergence is required at each stage. Distinguish fixed-step integrate from adaptive_sdirk2, which estimates error from (two half steps−one full step)/3 and accepts the two-half-step solution."
        ],
        "assumptions_ja": [
          "対象は実数の1次元配列で表すODE y'=f(t,y)。整合するJacobian ∂f/∂yを呼び出し側が与える。",
          "A=[[γ,0],[1−γ,γ]]、b=(1−γ,γ)、c=(γ,1)、γ=1−1/√2。最終段を次の解にするstiffly accurate版。",
          "正確な段階解に対する安定関数はR(z)=[1+(1−2γ)z]/(1−γz)^2。このγではA安定かつ左半平面で|z|→∞のときR→0となる。",
          "実装では各段階のNewton収束が必要。固定刻みintegrateと、(2半歩−1全歩)/3を使って2半歩の解を採用するadaptive_sdirk2を区別する。"
        ],
        "boundary_conditions": "Spatial boundaries do not apply to the ODE time step itself. For semidiscrete PDEs, incorporate boundary conditions and their time dependence consistently into the RHS and Jacobian.",
        "boundary_conditions_ja": "ODE時間積分単体には空間境界条件は該当しない。PDEの半離散系に使う場合、境界条件とその時刻依存性を右辺とJacobianへ整合して組み込む。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "stiff"
        ],
        "depth_additional_releases": [
          {
            "case_ids": [
              "enzyme-qssa"
            ],
            "edition": "2026-11-25",
            "group": "small-models"
          }
        ],
        "depth_release": {
          "case_ids": [
            "robertson-stiff-kinetics",
            "van-der-pol-stiff-transition"
          ],
          "edition": "2026-11-24-r2",
          "group": "ode-adaptivity"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "sdirk2",
        "limitations": {
          "en": "L-stability concerns the linear test equation with accurate stage solves; it guarantees neither large-step accuracy, nonlinear convergence nor positivity. A Newton failure raises in the fixed version and rejects a trial in the adaptive wrapper. Adaptivity uses step doubling, not an embedded pair; rtol/atol control a local error scale, not a guaranteed final global error. General DAEs, mass matrices and events are not implemented. The preceding limitations describe earlier editions. This additional release: Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
          "ja": "L安定性は正確な段階解を前提とする線形試験方程式の性質であり、大刻みの精度・非線形収束・正値性を保証しない。Newton失敗時は固定版が例外、適応版が試行棄却を行う。埋込み対ではなくステップ倍化で、rtol/atolは局所誤差尺度であり最終大域誤差の保証ではない。一般DAE、質量行列、イベント処理は未実装。 上記の制限は既存配布版の範囲です。今回の追加配布版：保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。 測定後の報告範囲変更で、数値的な修復ではありません。初回誤差4.535633779e-5は元目標2e-5を超えます。局所rtolは大域誤差を保証せず、報告検証の合格は全元目標の達成ではありません。大μ全周期は対象外です。"
        },
        "metadata_review": {
          "level": "method-specific source-and-code inspection; no numerical rerun; reference access recorded individually",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "The Jacobian is inconsistent or unconverged Newton stages would be accepted.",
              "This implementation alone must supply DAE support, strict positivity, event detection or guaranteed global-error control."
            ],
            "ja": [
              "Jacobianが不整合、またはNewtonが収束しない状態のまま解を採用する。",
              "DAE、厳密な正値性、イベント検出や保証付き大域誤差制御をこの実装だけで必要とする。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected GAMMA, both stage times/coefficients and Newton calls.",
                "ja": "GAMMA、2段の時刻・係数、Newton呼び出しを確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "The integrator takes f and jac and does not impose boundaries.",
                "ja": "時間積分器はfとjacを引数に取り、境界を設定しない。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Separates L-stability, iterative convergence and local-error control.",
                "ja": "L安定性、反復収束、局所誤差制御の条件を分離。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified componentwise ODE/Jacobian units and tolerance scaling.",
                "ja": "成分ごとのODE/Jacobian単位と許容値尺度を指定。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "ODE initial-value problems with rapidly decaying modes and slower evolution.",
            "ja": "速い減衰モードと遅い変化が共存する常微分方程式の初期値問題。"
          },
          "use_when": {
            "en": [
              "Stiff decay must be damped with second-order stepping, and an RHS/Jacobian are available.",
              "Implicit-stage convergence and tolerance-refinement comparisons can be monitored."
            ],
            "ja": [
              "硬い減衰を抑えつつ2次精度で進め、右辺とJacobianを用意できる。",
              "陰的段階の収束と、許容誤差を変えた結果の比較を管理できる。"
            ]
          },
          "variant": {
            "en": "sdirk2_step in stiff.py: two-stage second-order stiffly accurate SDIRK with γ=1−1/√2. Newton uses tolerance 2×10^-12 and at most 25 iterations. The separate adaptive wrapper uses step doubling.",
            "ja": "stiff.pyのsdirk2_step: γ=1−1/√2の2段2次stiffly accurate SDIRK。Newtonは許容値2×10^-12・最大25回。適応ラッパーは独立のステップ倍化。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "GAMMA; _stage; sdirk2_step; integrate; adaptive_sdirk2",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/stiff.py"
              },
              {
                "kind": "test",
                "label": "test_implicit_orders_on_nonautonomous_nonlinear_exact_solution; test_stiff_decay_and_local_error_control",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_new_models.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "Alexander full-text coefficient tables and proofs.",
                "New runs, general DAEs, stiff-PDE order reduction or Newton convergence for arbitrary systems."
              ],
              "ja": [
                "Alexander原報全文の係数表・証明の照合。",
                "今回の数値再実行、一般DAE、硬いPDEでの次数低下や任意系のNewton収束。"
              ]
            },
            "summary": {
              "en": "Read GAMMA, _stage, sdirk2_step, integrate and adaptive_sdirk2 in stiff.py. Inspected test_new_models.py for nonautonomous nonlinear second-order convergence, stiff decay, tolerance comparisons and failure at the trial limit. No new numerical run or rerun was performed.",
              "ja": "stiff.pyのGAMMA・_stage・sdirk2_step・integrate・adaptive_sdirk2を読んだ。test_new_models.pyの非自律非線形の2次収束、硬い減衰、許容誤差比較、試行上限での例外を確認。新規計算・再実行なし。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "L-stable SDIRK2",
          "ja": "L安定なSDIRK2"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/stiff-adaptive-steps/#sdirk2",
          "ja": "/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#sdirk2"
        },
        "references": [
          {
            "bibliography_id": "alexander1977",
            "kind": "primary-research",
            "label": "Alexander (1977). Diagonally Implicit Runge–Kutta Methods for Stiff O.D.E.’s.",
            "role": "original-method",
            "scope": "Primary source for the two-stage second-order stiffly stable DIRK family; the selected gamma and stability function are established from the local tableau and official supplementary documentation.",
            "supports": {
              "en": "Primary paper for two-stage second-order stiff DIRK formulae. The selected coefficient is separately identified from the code and official documentation.",
              "ja": "2段2次の硬い系向けDIRK法の一次文献。採用γと安定関数は本サイトの係数および公式補足資料から特定し、原報全文確認とは区別する。"
            },
            "url": "https://doi.org/10.1137/0714068",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and metadata; full-text tableau not reviewed.",
              "url": "https://epubs.siam.org/doi/10.1137/0714068"
            }
          },
          {
            "kind": "official-documentation",
            "label": "MOOSE. LStableDirk2.",
            "role": "formulation",
            "scope": "Official implementation documentation relating the two-stage second-order L-stable DIRK method to Alexander (1977); supplementary to the primary paper, not a replacement for it.",
            "supports": {
              "en": "Official documentation identifies the two-stage second-order L-stable method and its Alexander reference. Equation images were not readable in the text extraction; local coefficients are the implementation evidence.",
              "ja": "Alexander法との関係と2段2次・L安定性を明記する公式実装資料。数式画像は今回のテキスト取得では読めておらず、係数はローカル実装を根拠にする。"
            },
            "url": "https://mooseframework.inl.gov/source/timeintegrators/LStableDirk2.html",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "LStableDirk2 description, Notes and References; equation images were not extracted by the text browser.",
              "url": "https://mooseframework.inl.gov/source/timeintegrators/LStableDirk2.html"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A two-stage second-order implicit Runge–Kutta method for stiff ODE decay. The release uses stiffly accurate L-stable SDIRK with γ=1−1/√2 and Newton stage solves; a separate wrapper adds step-doubling local-error control. Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA.",
          "ja": "硬い常微分方程式の減衰を扱う2段2次の陰的Runge–Kutta法。公開版はγ=1−1/√2のstiffly accurateなL安定SDIRKで、各段階にNewton法を用い、別のラッパーでステップ倍化による局所誤差制御を行う。 追加固定例：Robertson反応系の初期剛性と実誤差、van der Polの短時間剛性遷移。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
                "ja": "保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。"
              },
              {
                "en": "This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
                "ja": "測定後の報告範囲変更で、数値的な修復ではありません。初回誤差4.535633779e-5は元目標2e-5を超えます。局所rtolは大域誤差を保証せず、報告検証の合格は全元目標の達成ではありません。大μ全周期は対象外です。"
              }
            ],
            "release": {
              "case_ids": [
                "robertson-stiff-kinetics",
                "van-der-pol-stiff-transition"
              ],
              "edition": "2026-11-24-r2",
              "group": "ode-adaptivity"
            },
            "scope": {
              "en": "Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope.",
              "ja": "追加固定例：Robertson反応系の初期剛性と実誤差、van der Polの短時間剛性遷移。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction.",
                "ja": "2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。"
              }
            ],
            "release": {
              "case_ids": [
                "enzyme-qssa"
              ],
              "edition": "2026-11-25",
              "group": "small-models"
            },
            "scope": {
              "en": "Fixed educational executions: Enzyme conservation and QSSA.",
              "ja": "固定した教育用実行例：酵素反応の保存と準定常近似。"
            }
          }
        ],
        "test_files": [
          "test_new_models"
        ],
        "units": "h has time units, f_i has y_i/time, and J_ij has y_i/(y_j×time). Nondimensionalization or component scaling is needed: the fixed Newton tolerance 2×10^-12 does not automatically adapt to arbitrary physical units. Adaptive atol sets state scales and rtol is dimensionless.",
        "units_ja": "hは時間、f_iはy_i/時間、Jacobian要素J_ijはy_i/(y_j×時間)。無次元化または成分尺度の調整が必要で、固定のNewton許容値2×10^-12は任意の物理単位に自動対応しない。適応版のatolは状態尺度、rtolは無次元。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/41",
        "record_sha256": "b3de9051de38a997dbe4c2824a456e5768ddcfd0100f0ea0f5448d06997cd829",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/stiff-adaptive-steps/#sdirk2",
      "ja": "/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#sdirk2"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A two-stage second-order implicit Runge–Kutta method for stiff ODE decay. The release uses stiffly accurate L-stable SDIRK with γ=1−1/√2 and Newton stage solves; a separate wrapper adds step-doubling local-error control. Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA. L-stability concerns the linear test equation with accurate stage solves; it guarantees neither large-step accuracy, nonlinear convergence nor positivity. A Newton failure raises in the fixed version and rejects a trial in the adaptive wrapper. Adaptivity uses step doubling, not an embedded pair; rtol/atol control a local error scale, not a guaranteed final global error. General DAEs, mass matrices and events are not implemented. The preceding limitations describe earlier editions. This additional release: Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "L-stable SDIRK2",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-sdirk2"
    },
    "coverage": "Resource metadata for method sdirk2. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_sdirk2.md",
        "id": {
          "type": "local",
          "value": "nma-method-sdirk2-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A two-stage second-order implicit Runge–Kutta method for stiff ODE decay. The release uses stiffly accurate L-stable SDIRK with γ=1−1/√2 and Newton stage solves; a separate wrapper adds step-doubling local-error control. Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA. L-stability concerns the linear test equation with accurate stage solves; it guarantees neither large-step accuracy, nonlinear convergence nor positivity. A Newton failure raises in the fixed version and rejects a trial in the adaptive wrapper. Adaptivity uses step doubling, not an embedded pair; rtol/atol control a local error scale, not a guaranteed final global error. General DAEs, mass matrices and events are not implemented. The preceding limitations describe earlier editions. This additional release: Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
        "keywords": [
          "method",
          "sdirk2",
          "L安定なSDIRK2",
          "L-stable SDIRK2",
          "SDIRK2法",
          "2次SDIRK",
          "nma-method-sdirk2"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "L-stable SDIRK2",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-sdirk2",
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
    "method",
    "sdirk2",
    "L安定なSDIRK2",
    "L-stable SDIRK2",
    "SDIRK2法",
    "2次SDIRK",
    "nma-method-sdirk2"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "L-stable SDIRK2",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-sdirk2",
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

# L-stable SDIRK2

Metadata record describing an atlas method resource. A two-stage second-order implicit Runge–Kutta method for stiff ODE decay. The release uses stiffly accurate L-stable SDIRK with γ=1−1/√2 and Newton stage solves; a separate wrapper adds step-doubling local-error control. Additional fixed examples: Robertson kinetics: initial stiffness and actual error, Van der Pol: an early stiffness transition. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA. L-stability concerns the linear test equation with accurate stage solves; it guarantees neither large-step accuracy, nonlinear convergence nor positivity. A Newton failure raises in the fixed version and rejects a trial in the adaptive wrapper. Adaptivity uses step doubling, not an embedded pair; rtol/atol control a local error scale, not a guaranteed final global error. General DAEs, mass matrices and events are not implemented. The preceding limitations describe earlier editions. This additional release: Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.

## Identity and scope

- Card ID: nma-method-sdirk2
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/41
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

L安定なSDIRK2

硬い常微分方程式の減衰を扱う2段2次の陰的Runge–Kutta法。公開版はγ=1−1/√2のstiffly accurateなL安定SDIRKで、各段階にNewton法を用い、別のラッパーでステップ倍化による局所誤差制御を行う。 追加固定例：Robertson反応系の初期剛性と実誤差、van der Polの短時間剛性遷移。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
