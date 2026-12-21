---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Explicit time integration combines an embedded 5(4) error estimator, adaptive steps, a quartic continuous extension and directed events. No general guarantee is provided for stiff systems, tangential roots, multiple crossings per step or reset systems. Local tolerances are not global error bounds.",
      "ja": "埋込み5(4)誤差推定と刻み制御、4次の連続拡張、向き付きイベントを組み合わせる陽的時間積分です。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "rk45",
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
      "en": "Dormand–Prince RK45",
      "ja": "Dormand–Prince RK45"
    },
    "original_metadata_description": {
      "en": "Explicit time integration combines an embedded 5(4) error estimator, adaptive steps, a quartic continuous extension and directed events.",
      "ja": "埋込み5(4)誤差推定と刻み制御、4次の連続拡張、向き付きイベントを組み合わせる陽的時間積分です。"
    },
    "records": [
      {
        "aliases": [
          "RK45",
          "Dormand-Prince 5(4)",
          "DOPRI5",
          "埋込みRunge–Kutta"
        ],
        "assumptions": [
          "The target is a smooth nonstiff initial-value problem; tolerances must match component scales.",
          "FSAL reuses the RHS owned by the accepted state and never promotes a rejected trial endpoint.",
          "Simple sign crossings are localized on interpolants of retained accepted steps."
        ],
        "assumptions_ja": [
          "滑らかな非硬い初期値問題を対象とし、許容誤差は成分の尺度に合わせます。",
          "FSALは受理状態の右辺を再利用し、棄却した試行の端点で置き換えません。",
          "保存した受理区間の補間を用いて単純な符号交差を探します。"
        ],
        "boundary_conditions": "The ODE step has no spatial boundary; an RHS for a semidiscrete PDE must supply its boundaries.",
        "boundary_conditions_ja": "ODE自体に空間境界はなく、空間離散した系では右辺が境界を供給します。",
        "code_mapping_scope": "The separately versioned supplement is the executable evidence for the fixed examples; chapter links are additional context.",
        "code_mapping_scope_ja": "実行の根拠は版を固定した追加配布例です。章へのリンクは補足解説です。",
        "code_modules": [],
        "depth_additional_releases": [
          {
            "case_ids": [
              "hodgkin-huxley-controls"
            ],
            "edition": "2026-11-25",
            "group": "biology-ode-controls"
          },
          {
            "case_ids": [
              "fisher-kpp-special-front",
              "schnakenberg-2d-boundary-modes",
              "keller-segel-forced-flux"
            ],
            "edition": "2026-11-25",
            "group": "biology-space-controls"
          }
        ],
        "depth_release": {
          "case_ids": [
            "rk45-dense-events"
          ],
          "edition": "2026-11-24-r2",
          "group": "ode-adaptivity"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "rk45",
        "limitations": {
          "en": "No general guarantee is provided for stiff systems, tangential roots, multiple crossings per step or reset systems. Local tolerances are not global error bounds.",
          "ja": "硬い系、接触根、1刻み内の複数交差、reset系の一般保証はありません。局所許容誤差を大域誤差の上界とみなしません。"
        },
        "metadata_review": {
          "level": "Frozen inputs and criteria, independently reviewed references, actual canonical main and independently extracted ZIP pytest/all-input rerun; scope is release-specific.",
          "on": "2026-11-24",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Dormand–Prince RK45",
          "ja": "Dormand–Prince RK45"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/stiff-adaptive-steps/#rk45",
          "ja": "/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#rk45"
        },
        "references": [
          {
            "label": "SciPy1.14.1 RK45 coefficient and dense-output source",
            "scope": "Read C, A, B, E, P, stage evaluation, accepted/rejected FSAL updates and quartic evaluation. The original Dormand–Prince 1980 and Shampine 1986 papers remain unread beyond bibliography. The adapted coefficient BSD notice is retained.",
            "url": "https://github.com/scipy/scipy/blob/v1.14.1/scipy/integrate/_ivp/rk.py",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-release-source-selected-functions"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Explicit time integration combines an embedded 5(4) error estimator, adaptive steps, a quartic continuous extension and directed events.",
          "ja": "埋込み5(4)誤差推定と刻み制御、4次の連続拡張、向き付きイベントを組み合わせる陽的時間積分です。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "There is no general guarantee for tangential roots, multiple crossings within a step or systems with resets. Initial-zero and ownership controls are limited component tests; local tolerances and global accuracy remain distinct.",
                "ja": "接触根・1刻み内の多重交差・reset付き系の一般性は保証しません。初期零/所有権/resetは限定成分対照で、局所許容誤差と大域精度を同一視しません。"
              }
            ],
            "release": {
              "case_ids": [
                "rk45-dense-events"
              ],
              "edition": "2026-11-24-r2",
              "group": "ode-adaptivity"
            },
            "scope": {
              "en": "Additional fixed examples: RK45: embedded errors, dense output and events. See each release for assumptions and checked scope.",
              "ja": "追加固定例：RK45の埋込み推定・補間・イベント。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
                "ja": "1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "hodgkin-huxley-controls"
              ],
              "edition": "2026-11-25",
              "group": "biology-ode-controls"
            },
            "scope": {
              "en": "Compare analytic clamp gates and a four-state system with segment-owned current.",
              "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。"
            }
          },
          {
            "limits": [
              {
                "en": "The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
                "ja": "特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
              },
              {
                "en": "This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds.",
                "ja": "短時間の小振幅・固定初期値です。一般的な模様選択、成長後の成熟パターン、原著図の再現は主張しません。有限の参照差を連続体誤差の厳密上界と呼びません。"
              },
              {
                "en": "This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                "ja": "著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
              }
            ],
            "release": {
              "case_ids": [
                "fisher-kpp-special-front",
                "schnakenberg-2d-boundary-modes",
                "keller-segel-forced-flux"
              ],
              "edition": "2026-11-25",
              "group": "biology-space-controls"
            },
            "scope": {
              "en": "Separate profile, phase, grid, time and finite-boundary errors.; Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.; Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.",
              "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。; 2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。; 滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。"
            }
          }
        ],
        "test_files": [],
        "units": "Time and step size share units; atol has each state component's units and rtol is dimensionless.",
        "units_ja": "時刻と刻みは同じ単位です。atolは各成分、rtolは無次元の尺度です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/159",
        "record_sha256": "0f41ff858fc3ad8bc2e865342f4afa7604fa500e08f18b3c0b107da4d072ed17",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/stiff-adaptive-steps/#rk45",
      "ja": "/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#rk45"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Explicit time integration combines an embedded 5(4) error estimator, adaptive steps, a quartic continuous extension and directed events. No general guarantee is provided for stiff systems, tangential roots, multiple crossings per step or reset systems. Local tolerances are not global error bounds.",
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
      "title": "Dormand–Prince RK45",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-rk45"
    },
    "coverage": "Resource metadata for method rk45. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_rk45.md",
        "id": {
          "type": "local",
          "value": "nma-method-rk45-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Explicit time integration combines an embedded 5(4) error estimator, adaptive steps, a quartic continuous extension and directed events. No general guarantee is provided for stiff systems, tangential roots, multiple crossings per step or reset systems. Local tolerances are not global error bounds.",
        "keywords": [
          "method",
          "rk45",
          "Dormand–Prince RK45",
          "RK45",
          "Dormand-Prince 5(4)",
          "DOPRI5",
          "埋込みRunge–Kutta",
          "nma-method-rk45"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Dormand–Prince RK45",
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
  "id": "nma-method-rk45",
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
    "rk45",
    "Dormand–Prince RK45",
    "RK45",
    "Dormand-Prince 5(4)",
    "DOPRI5",
    "埋込みRunge–Kutta",
    "nma-method-rk45"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Dormand–Prince RK45",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-rk45",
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

# Dormand–Prince RK45

Metadata record describing an atlas method resource. Explicit time integration combines an embedded 5(4) error estimator, adaptive steps, a quartic continuous extension and directed events. No general guarantee is provided for stiff systems, tangential roots, multiple crossings per step or reset systems. Local tolerances are not global error bounds.

## Identity and scope

- Card ID: nma-method-rk45
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/159
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Dormand–Prince RK45

埋込み5(4)誤差推定と刻み制御、4次の連続拡張、向き付きイベントを組み合わせる陽的時間積分です。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
