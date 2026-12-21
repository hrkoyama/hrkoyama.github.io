---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Read about SSPRK(3,3), follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
      "ja": "「SSPRK(3,3)」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "ssprk33",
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
      "en": "SSPRK(3,3)",
      "ja": "SSPRK(3,3)"
    },
    "original_metadata_description": {
      "en": "Read about SSPRK(3,3), follow the original references and inspect related educational code and checks.",
      "ja": "「SSPRK(3,3)」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "records": [
      {
        "aliases": [
          "SSPRK33",
          "SSPRK3",
          "Shu-Osher RK3",
          "SSP RK3",
          "TVD RK3"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "time_integration",
          "runge_kutta",
          "hamiltonian"
        ],
        "depth_additional_releases": [
          {
            "case_ids": [
              "euler-double-rarefaction-positivity"
            ],
            "edition": "2026-11-23-r2",
            "group": "euler-positivity"
          },
          {
            "case_ids": [
              "zalesak-rotation"
            ],
            "edition": "2026-11-23",
            "group": "zalesak"
          },
          {
            "case_ids": [
              "srhd-collision",
              "srmhd-alfven"
            ],
            "edition": "2026-11-23",
            "group": "relativistic"
          },
          {
            "case_ids": [
              "fisher-kpp-special-front",
              "keller-segel-forced-flux"
            ],
            "edition": "2026-11-25",
            "group": "biology-space-controls"
          }
        ],
        "depth_previous_status": "educational-example",
        "depth_release": {
          "case_ids": [
            "low-mach-vortex"
          ],
          "edition": "2026-11-23",
          "group": "low-mach"
        },
        "depth_scope": {
          "en": "A fixed smooth 2D Euler isentropic vortex at background Mach numbers .1 and .01 compares ordinary Roe and Miczek-type dissipation-matrix preconditioning D=P⁻¹|PA|, with unlimited central primitive-variable MUSCL reconstruction for both. SSPRK(3,3) retains physical time and the acoustic CFL. Velocity error, dynamically normalized pressure error, periodic conservation and sampled Fourier diagnostics are evaluated separately. Pseudo-time or dual-time steady acceleration, slope limiting and TVD guarantees remain outside this example. The additional double rarefaction connects one-dimensional conservative MUSCL, shared Lax–Friedrichs fluxes, mean-preserving positive-state scaling and SSPRK(3,3). Check the admissible CFL/wave-speed conditions, means and faces at each forward-Euler candidate/SSP stage, and conservation budgets; this does not certify general Euler, WENO, DG or MHD positivity. The additional Zalesak-type example is two-dimensional scalar rotation in a prescribed divergence-free velocity. Compare donor-cell upwinding and minmod MUSCL with the same periodic grid and SSPRK(3,3), measuring stage bounds, conservation and full-turn shape errors. It does not certify FCT or general multidimensional Euler bounds. Additional lightweight1D SRHD symmetric collision/SRMHD finite-amplitude CP wave use the shared full7-variable stress/induction,MUSCL-minmod,causalHLL±1,SSPRK33 and Z recovery; no generic Riemann,GR or extreme-speed claim.",
          "ja": "背景Mach数.1/.01の滑らかな2D Euler等エントロピー渦で、両流束に無制限の中心primitive MUSCL再構築を用い、通常RoeとMiczek系の数値散逸行列前処理D=P⁻¹|PA|を比較します。SSPRK(3,3)で元の物理時間項と音響CFLを保ち、速度誤差・動圧規格化した圧力誤差・周期保存収支・標本Fourier診断を分けて評価します。擬似時間・二重時間積分の定常加速や、勾配制限・TVDの保証は扱いません。 追加の二重膨張波は1次元保存量MUSCL・共有Lax–Friedrichs流束・平均を保つ正値状態スケーリング・SSPRK(3,3)を接続した限定例です。許容CFLと波速条件、各前進Euler候補・SSP段の平均と面状態、保存収支を測り、一般のEuler・WENO・DG・MHDの正値性保証へ拡張しません。 追加のZalesak型例は与えた発散ゼロ速度による2次元スカラー回転輸送です。同一の周期格子・SSPRK(3,3)で一次風上とminmod MUSCLを比較し、各段の範囲・保存量と一回転後の形状誤差を調べます。FCT法や多次元Euler全般の有界性を認証しません。 追加の軽量1D SRHD対称衝突/SRMHD有限振幅円偏極波は、同じ完全7量の応力/誘導、MUSCL-minmod、因果的HLL±1、SSPRK33とZ回復を使用。一般Riemann・GR・極端速度の認証ではありません。"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "ssprk33",
        "limitations": {
          "en": "See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
          "ja": "対象方程式・境界条件・検証の範囲は解説章と各コードを確認してください。教育用例は汎用ソルバーの完成を意味しません。"
        },
        "metadata_review": {
          "level": "chapter-linked; detailed method-specific curation in progress",
          "on": "2026-11-21"
        },
        "name": {
          "en": "SSPRK(3,3)",
          "ja": "SSPRK(3,3)"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/time-step-updates/#ssprk33",
          "ja": "/numerical-methods-atlas/ja/read/time-step-updates/#ssprk33"
        },
        "references": [
          {
            "label": "A Proposed Modification to the Robert–Asselin Time Filter (2009)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1175/2009MWR2724.1"
          },
          {
            "label": "Strong Stability-Preserving High-Order Time Discretization Methods (2001)",
            "scope": "Checked the three-stage updates and the forward-Euler hypothesis behind SSP. No general SSP/TVD/nonlinear stability guarantee is borrowed for this Miczek flux; the stated Fourier matrices and actual stage states are checked separately.",
            "url": "https://doi.org/10.1137/S003614450036757X"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Read about SSPRK(3,3), follow the original references and inspect related educational code and checks.",
          "ja": "「SSPRK(3,3)」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
                "ja": "特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
              },
              {
                "en": "This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                "ja": "著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
              }
            ],
            "release": {
              "case_ids": [
                "fisher-kpp-special-front",
                "keller-segel-forced-flux"
              ],
              "edition": "2026-11-25",
              "group": "biology-space-controls"
            },
            "scope": {
              "en": "Separate profile, phase, grid, time and finite-boundary errors.; Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.",
              "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。; 滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。"
            }
          }
        ],
        "test_files": [
          "test_time_geometry",
          "test_runge_kutta",
          "test_hamiltonian"
        ],
        "units": null
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/33",
        "record_sha256": "704261db97fcb32dd0dade22552b602cdf74ba67754e70b85c01c2ca185b4746",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/time-step-updates/#ssprk33",
      "ja": "/numerical-methods-atlas/ja/read/time-step-updates/#ssprk33"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Read about SSPRK(3,3), follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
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
      "title": "SSPRK(3,3)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-ssprk33"
    },
    "coverage": "Resource metadata for method ssprk33. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_ssprk33.md",
        "id": {
          "type": "local",
          "value": "nma-method-ssprk33-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Read about SSPRK(3,3), follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
        "keywords": [
          "method",
          "ssprk33",
          "SSPRK(3,3)",
          "SSPRK33",
          "SSPRK3",
          "Shu-Osher RK3",
          "SSP RK3",
          "TVD RK3",
          "nma-method-ssprk33"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SSPRK(3,3)",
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
  "id": "nma-method-ssprk33",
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
    "ssprk33",
    "SSPRK(3,3)",
    "SSPRK33",
    "SSPRK3",
    "Shu-Osher RK3",
    "SSP RK3",
    "TVD RK3",
    "nma-method-ssprk33"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SSPRK(3,3)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-ssprk33",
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

# SSPRK(3,3)

Metadata record describing an atlas method resource. Read about SSPRK(3,3), follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.

## Identity and scope

- Card ID: nma-method-ssprk33
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/33
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

SSPRK(3,3)

「SSPRK(3,3)」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
