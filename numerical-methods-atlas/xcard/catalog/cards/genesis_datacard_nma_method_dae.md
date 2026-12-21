---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Small fixed examples compare backward Euler and Newton for index-one DAEs, consistent initialization, conservation and constraint drift. Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Scope is limited to small fixed systems and inputs. The coarse Robertson schedule does not meet the original temporal accuracy/refinement goals; those false decisions are retained and shown. Underlying ODEs based on differentiated constraints can drift from the original constraint. General index handling, large sparse DAEs and convergence for arbitrary inputs are unverified. The preceding limitations describe earlier editions. This additional release: One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
      "ja": "小規模な固定例で、index-1 DAEの後退Euler・Newton法、整合初期化、保存則と拘束ドリフトを比較します。 追加固定例：index-1 DAEの整合初期化と離散残差、Robertson保存制約DAEと公式IDA保存値、振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "dae",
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
      "en": "Differential-algebraic equations / DAE",
      "ja": "微分代数方程式（DAE）"
    },
    "original_metadata_description": {
      "en": "Small fixed examples compare backward Euler and Newton for index-one DAEs, consistent initialization, conservation and constraint drift. Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope.",
      "ja": "小規模な固定例で、index-1 DAEの後退Euler・Newton法、整合初期化、保存則と拘束ドリフトを比較します。 追加固定例：index-1 DAEの整合初期化と離散残差、Robertson保存制約DAEと公式IDA保存値、振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "DAE法",
          "differential algebraic equation",
          "微分代数方程式法"
        ],
        "assumptions": [
          "For the index-one examples, the algebraic constraint Jacobian must be nonsingular on the selected branch and Newton iterations must satisfy fixed criteria.",
          "Backward-Euler residuals use explicit differential and algebraic row scales. Consistent initialization and rejection of inconsistent input are checked separately.",
          "The position-constrained pendulum is index three. Its examples use an underlying ODE and constraint-error stabilization, not a general high-index DAE solver.",
          "Comparisons with stored official IDA output are distinct from newly executed Radau/BDF/DOP853 references. The IDA executable is not newly run."
        ],
        "assumptions_ja": [
          "index-1の例では代数拘束のJacobianが選んだ解枝で正則で、Newton反復が固定基準を満たす必要があります。",
          "後退Eulerの残差を解き、微分行と代数行の尺度を入力で指定します。整合初期値と不整合入力の拒否を別に確認します。",
          "位置拘束の振り子はindex-3系です。追加例は微分拘束に基づくODEと拘束誤差の安定化を扱い、汎用高index DAEソルバーではありません。",
          "公式IDAの保存済み印字値との比較と、新たに実行したRadau/BDF/DOP853参照を区別します。IDA本体の新規実行はありません。"
        ],
        "boundary_conditions": "There is no spatial boundary. Algebraic constraints and consistent initial state/derivative data are part of the initial-value formulation.",
        "boundary_conditions_ja": "空間境界はありません。代数拘束と整合した初期状態・初期微分が初期値問題の条件です。",
        "code_mapping_scope": "Executable evidence is the separately versioned dae-controls supplement; it does not implement a general IDA replacement.",
        "code_mapping_scope_ja": "実行の根拠は版を固定したdae-controls追加配布です。汎用IDAの代替実装ではありません。",
        "code_modules": [],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "index1-dae-consistent-initialization",
            "robertson-conservation-dae",
            "high-index-pendulum"
          ],
          "edition": "2026-11-24",
          "group": "dae-controls"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "dae",
        "limitations": {
          "en": "Scope is limited to small fixed systems and inputs. The coarse Robertson schedule does not meet the original temporal accuracy/refinement goals; those false decisions are retained and shown. Underlying ODEs based on differentiated constraints can drift from the original constraint. General index handling, large sparse DAEs and convergence for arbitrary inputs are unverified. The preceding limitations describe earlier editions. This additional release: One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
          "ja": "固定した小規模系と入力に限ります。Robertsonの粗い刻みは当初の時間精度・収束目標を達成しておらず、元のFALSE判定を保存して表示します。微分した拘束を使うODEでは元の拘束がドリフトし得ます。一般のindex処理・大規模疎DAE・任意入力の収束は未検証です。 上記の制限は既存配布版の範囲です。今回の追加配布版：単一の製造正枝・固定BE計算です。IDA実行や一般DAEソルバーの検証ではありません。 公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。 投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
        },
        "metadata_review": {
          "level": "Small fixed-input educational implementation; canonical source and independently extracted ZIP verification are required before promotion. Original unmet accuracy goals remain explicit; source review is limited to the selected official sections and stored-output evidence.",
          "on": "2026-11-24",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Differential-algebraic equations / DAE",
          "ja": "微分代数方程式（DAE）"
        },
        "next_deliverable": {
          "en": "Other models and larger systems require separately frozen inputs, references and criteria.",
          "ja": "別のモデルや大規模化は、入力・参照・基準を改めて固定して検証します。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/constrained-time-steps/#dae",
          "ja": "/numerical-methods-atlas/ja/read/constrained-time-steps/#dae"
        },
        "references": [
          {
            "label": "Simultaneous Numerical Solution of Differential-Algebraic Equations (1971)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1109/tct.1971.1083221"
          },
          {
            "label": "SUNDIALS v7.1.1 IDA mathematics, section 5.2",
            "scope": "Residual form, BDF/Newton and consistent initialization sections selected. Section5.2 is not an IDA version. This authored MMS/BE solver is not IDA.",
            "url": "https://sundials.readthedocs.io/en/v7.1.1/ida/Mathematics_link.html",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-documentation-selected-equations"
            }
          },
          {
            "label": "SUNDIALS v7.1.1 idaRoberts_dns example",
            "scope": "Read residual/Jacobian, initialization, tolerances and print format. Own first two residual rows have opposite sign and the same zero set.",
            "url": "https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.c",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-source-selected-functions"
            }
          },
          {
            "label": "Stored official v7.1.1 IDA Robertson output",
            "scope": "Selected printed t=0.4 and4 values only, with Decimal rounding intervals. These approximate IDA values are not exact truth; no IDA run is performed here.",
            "url": "https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.out",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-stored-output-selected-rows"
            }
          },
          {
            "label": "NIST DLMF section22.19(i), pendulum",
            "scope": "Selected pendulum formulas, phase and modulus convention. Authored Cartesian conversion uses K-t; SciPy takes parameter m=k². No full chapter reading claimed.",
            "url": "https://dlmf.nist.gov/22.19",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-reference-selected-equations"
            }
          },
          {
            "label": "NIST DLMF section19.8(i), arithmetic-geometric mean",
            "scope": "Selected AGM/K identity; independent Decimal Machin pi and sine with explicit finite remainders qualify a single fixed modulus.",
            "url": "https://dlmf.nist.gov/19.8",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-reference-selected-equations"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Small fixed examples compare backward Euler and Newton for index-one DAEs, consistent initialization, conservation and constraint drift. Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope.",
          "ja": "小規模な固定例で、index-1 DAEの後退Euler・Newton法、整合初期化、保存則と拘束ドリフトを比較します。 追加固定例：index-1 DAEの整合初期化と離散残差、Robertson保存制約DAEと公式IDA保存値、振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification.",
                "ja": "単一の製造正枝・固定BE計算です。IDA実行や一般DAEソルバーの検証ではありません。"
              },
              {
                "en": "Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
                "ja": "公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。"
              },
              {
                "en": "No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
                "ja": "投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "index1-dae-consistent-initialization",
                "robertson-conservation-dae",
                "high-index-pendulum"
              ],
              "edition": "2026-11-24",
              "group": "dae-controls"
            },
            "scope": {
              "en": "Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope.",
              "ja": "追加固定例：index-1 DAEの整合初期化と離散残差、Robertson保存制約DAEと公式IDA保存値、振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Examples are nondimensional. Differential and algebraic residual rows use explicitly declared scales; their unscaled norms need not have the same units.",
        "units_ja": "例は無次元です。微分残差と代数残差の行は明示した尺度を使い、生の残差ノルムが同じ単位を持つとは限りません。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/128",
        "record_sha256": "ee94a9ca537aa6c0c1a15126b0530260d141d44c355a0c4b09f601acc1db6ab8",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/constrained-time-steps/#dae",
      "ja": "/numerical-methods-atlas/ja/read/constrained-time-steps/#dae"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Small fixed examples compare backward Euler and Newton for index-one DAEs, consistent initialization, conservation and constraint drift. Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Scope is limited to small fixed systems and inputs. The coarse Robertson schedule does not meet the original temporal accuracy/refinement goals; those false decisions are retained and shown. Underlying ODEs based on differentiated constraints can drift from the original constraint. General index handling, large sparse DAEs and convergence for arbitrary inputs are unverified. The preceding limitations describe earlier editions. This additional release: One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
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
      "title": "Differential-algebraic equations / DAE",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-dae"
    },
    "coverage": "Resource metadata for method dae. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_dae.md",
        "id": {
          "type": "local",
          "value": "nma-method-dae-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Small fixed examples compare backward Euler and Newton for index-one DAEs, consistent initialization, conservation and constraint drift. Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Scope is limited to small fixed systems and inputs. The coarse Robertson schedule does not meet the original temporal accuracy/refinement goals; those false decisions are retained and shown. Underlying ODEs based on differentiated constraints can drift from the original constraint. General index handling, large sparse DAEs and convergence for arbitrary inputs are unverified. The preceding limitations describe earlier editions. This additional release: One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
        "keywords": [
          "method",
          "dae",
          "微分代数方程式（DAE）",
          "Differential-algebraic equations / DAE",
          "DAE法",
          "differential algebraic equation",
          "微分代数方程式法",
          "nma-method-dae"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Differential-algebraic equations / DAE",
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
  "id": "nma-method-dae",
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
    "dae",
    "微分代数方程式（DAE）",
    "Differential-algebraic equations / DAE",
    "DAE法",
    "differential algebraic equation",
    "微分代数方程式法",
    "nma-method-dae"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Differential-algebraic equations / DAE",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-dae",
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

# Differential-algebraic equations / DAE

Metadata record describing an atlas method resource. Small fixed examples compare backward Euler and Newton for index-one DAEs, consistent initialization, conservation and constraint drift. Additional fixed examples: Consistent initialization and discrete residuals for an index-one DAE, Robertson conservation DAE and stored official IDA values, Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Scope is limited to small fixed systems and inputs. The coarse Robertson schedule does not meet the original temporal accuracy/refinement goals; those false decisions are retained and shown. Underlying ODEs based on differentiated constraints can drift from the original constraint. General index handling, large sparse DAEs and convergence for arbitrary inputs are unverified. The preceding limitations describe earlier editions. This additional release: One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.

## Identity and scope

- Card ID: nma-method-dae
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/128
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

微分代数方程式（DAE）

小規模な固定例で、index-1 DAEの後退Euler・Newton法、整合初期化、保存則と拘束ドリフトを比較します。 追加固定例：index-1 DAEの整合初期化と離散残差、Robertson保存制約DAEと公式IDA保存値、振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
