---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A shared foundation for the chain rule, forward/reverse modes and JVPs, with analytic, finite-difference and forward-AD verification on the same Bratu equation. Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope. Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope. Limited to educational real forward mode and small dense-Newton Bratu comparisons. Reverse mode, HVPs and matrix-free Newton–Krylov remain explanatory only. A separate dedicated supplement verifies implicit sensitivities and discrete adjoints. Additional fixed examples: An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee. The preceding limitations describe earlier editions. This additional release: Not a general NumPy/JAX replacement or complex AD system. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
      "ja": "共通基盤として連鎖律・前進／逆モード・JVPを学び、同じBratu方程式で解析微分・有限差分・前進モード自動微分を検証する。 追加固定例：解析・中央差分・方向ADによるJacobian不要Newton–Krylov。条件と検証範囲は各配布版で確認してください。 追加固定例：独自逆モードVJPとJVP/VJP双対性、HVPと状態固定・陰関数全微分の区別、非滑らか点・分岐・停止条件の微分範囲。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "automatic-differentiation",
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
      "en": "Automatic differentiation",
      "ja": "自動微分"
    },
    "original_metadata_description": {
      "en": "A shared foundation for the chain rule, forward/reverse modes and JVPs, with analytic, finite-difference and forward-AD verification on the same Bratu equation. Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope. Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope.",
      "ja": "共通基盤として連鎖律・前進／逆モード・JVPを学び、同じBratu方程式で解析微分・有限差分・前進モード自動微分を検証する。 追加固定例：解析・中央差分・方向ADによるJacobian不要Newton–Krylov。条件と検証範囲は各配布版で確認してください。 追加固定例：独自逆モードVJPとJVP/VJP双対性、HVPと状態固定・陰関数全微分の区別、非滑らか点・分岐・停止条件の微分範囲。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "AD",
          "自動微分法",
          "automatic differentiation",
          "アルゴリズム微分",
          "Bratu",
          "JVP",
          "forward mode",
          "前進モード",
          "双対数"
        ],
        "assumptions": null,
        "autodiff_release": {
          "archive": "autodiff-2026-11-22.zip",
          "base": "/code/autodiff/2026-11-22/",
          "edition": "2026-11-22",
          "evidence": "docs/figures/autodiff-bratu.json",
          "manifest": "source-manifest.json",
          "verification": "verification.json"
        },
        "boundary_conditions": null,
        "code_mapping_scope": "Supplemental immutable AD edition; the original general code edition is unchanged. One residual and the existing Armijo-damped Newton solver; analytic Jacobian, coordinate finite differences and seeded dual-number Jacobian. Eight dedicated tests.",
        "code_modules": [],
        "depth_additional_releases": [
          {
            "case_ids": [
              "reverse-vjp-duality",
              "hessian-vector-products",
              "kink-branch-derivatives"
            ],
            "edition": "2026-11-24",
            "group": "reverse-higher-ad"
          }
        ],
        "depth_release": {
          "case_ids": [
            "bratu-matrix-free-jfnk"
          ],
          "edition": "2026-11-24-r2",
          "group": "bratu-continuation-jfnk"
        },
        "group": {
          "en": "Linear & nonlinear solvers",
          "id": "solvers",
          "ja": "線形・非線形解法"
        },
        "id": "automatic-differentiation",
        "limitations": {
          "en": "Limited to educational real forward mode and small dense-Newton Bratu comparisons. Reverse mode, HVPs and matrix-free Newton–Krylov remain explanatory only. A separate dedicated supplement verifies implicit sensitivities and discrete adjoints. Additional fixed examples: An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee. The preceding limitations describe earlier editions. This additional release: Not a general NumPy/JAX replacement or complex AD system. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
          "ja": "教育用の実数前進モードとBratuの小規模密行列Newton比較に限定。逆モード、HVP、行列不要Newton–Krylovは解説のみ。陰関数微分・随伴法の実行検証は別の専用配布版で扱う。 追加固定例：小1次元BVP向けの教育実装です。ADは四則・exp・境界paddingの方向微分に限ります。小Hessenberg行列と基底は保持します。ηの固定下限があるため、原著EWの漸近収束定理、一般AD/PETScとの同等性、速度向上や大域収束は主張しません。 上記の制限は既存配布版の範囲です。今回の追加配布版：一般のNumPy/JAX置換や複素数ADではありません。 一般のreduced inverse Hessianや有限Newton traceの数学的陰関数微分とは主張しません。 選択した分岐の微分は普遍的なsubgradientや非滑らかな写像の線形微分ではありません。"
        },
        "metadata_review": {
          "level": "scoped forward-mode implementation; analytic/finite-difference/AD derivatives and Bratu refinement checked",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Automatic differentiation",
          "ja": "自動微分"
        },
        "next_deliverable": {
          "en": "Separate executable checks for reverse mode and Hessian-vector products. Implicit differentiation and adjoints now have a separate Bratu sensitivity chapter.",
          "ja": "逆モードとHessian–vector積の独立した実行検証。陰関数微分・随伴法は専用のBratu感度章を参照。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/automatic-differentiation/#forward-mode",
          "ja": "/numerical-methods-atlas/ja/read/automatic-differentiation/#forward-mode"
        },
        "references": [
          {
            "label": "A simple automatic derivative evaluation program (1964)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1145/355586.364791"
          },
          {
            "label": "Taylor expansion of the accumulated rounding error (1976)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1007/bf01931367"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A shared foundation for the chain rule, forward/reverse modes and JVPs, with analytic, finite-difference and forward-AD verification on the same Bratu equation. Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope. Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope.",
          "ja": "共通基盤として連鎖律・前進／逆モード・JVPを学び、同じBratu方程式で解析微分・有限差分・前進モード自動微分を検証する。 追加固定例：解析・中央差分・方向ADによるJacobian不要Newton–Krylov。条件と検証範囲は各配布版で確認してください。 追加固定例：独自逆モードVJPとJVP/VJP双対性、HVPと状態固定・陰関数全微分の区別、非滑らか点・分岐・停止条件の微分範囲。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee.",
                "ja": "小1次元BVP向けの教育実装です。ADは四則・exp・境界paddingの方向微分に限ります。小Hessenberg行列と基底は保持します。ηの固定下限があるため、原著EWの漸近収束定理、一般AD/PETScとの同等性、速度向上や大域収束は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "bratu-matrix-free-jfnk"
              ],
              "edition": "2026-11-24-r2",
              "group": "bratu-continuation-jfnk"
            },
            "scope": {
              "en": "Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope.",
              "ja": "追加固定例：解析・中央差分・方向ADによるJacobian不要Newton–Krylov。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Not a general NumPy/JAX replacement or complex AD system.",
                "ja": "一般のNumPy/JAX置換や複素数ADではありません。"
              },
              {
                "en": "No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives.",
                "ja": "一般のreduced inverse Hessianや有限Newton traceの数学的陰関数微分とは主張しません。"
              },
              {
                "en": "An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
                "ja": "選択した分岐の微分は普遍的なsubgradientや非滑らかな写像の線形微分ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "reverse-vjp-duality",
                "hessian-vector-products",
                "kink-branch-derivatives"
              ],
              "edition": "2026-11-24",
              "group": "reverse-higher-ad"
            },
            "scope": {
              "en": "Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope.",
              "ja": "追加固定例：独自逆モードVJPとJVP/VJP双対性、HVPと状態固定・陰関数全微分の区別、非滑らか点・分岐・停止条件の微分範囲。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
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
        "pointer": "/methods/129",
        "record_sha256": "4e4618a4ed7de0f723880ef91dcf3cd801164436c3edf51c2aa5ac94ad9d3004",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/automatic-differentiation/#forward-mode",
      "ja": "/numerical-methods-atlas/ja/read/automatic-differentiation/#forward-mode"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A shared foundation for the chain rule, forward/reverse modes and JVPs, with analytic, finite-difference and forward-AD verification on the same Bratu equation. Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope. Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope. Limited to educational real forward mode and small dense-Newton Bratu comparisons. Reverse mode, HVPs and matrix-free Newton–Krylov remain explanatory only. A separate dedicated supplement verifies implicit sensitivities and discrete adjoints. Additional fixed examples: An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee. The preceding limitations describe earlier editions. This additional release: Not a general NumPy/JAX replacement or complex AD system. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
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
      "title": "Automatic differentiation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-automatic-differentiation"
    },
    "coverage": "Resource metadata for method automatic-differentiation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_automatic_differentiation.md",
        "id": {
          "type": "local",
          "value": "nma-method-automatic-differentiation-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A shared foundation for the chain rule, forward/reverse modes and JVPs, with analytic, finite-difference and forward-AD verification on the same Bratu equation. Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope. Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope. Limited to educational real forward mode and small dense-Newton Bratu comparisons. Reverse mode, HVPs and matrix-free Newton–Krylov remain explanatory only. A separate dedicated supplement verifies implicit sensitivities and discrete adjoints. Additional fixed examples: An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee. The preceding limitations describe earlier editions. This additional release: Not a general NumPy/JAX replacement or complex AD system. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
        "keywords": [
          "method",
          "automatic-differentiation",
          "自動微分",
          "Automatic differentiation",
          "AD",
          "自動微分法",
          "automatic differentiation",
          "アルゴリズム微分",
          "Bratu",
          "JVP",
          "forward mode",
          "前進モード",
          "双対数",
          "nma-method-automatic-differentiation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Automatic differentiation",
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
  "id": "nma-method-automatic-differentiation",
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
    "automatic-differentiation",
    "自動微分",
    "Automatic differentiation",
    "AD",
    "自動微分法",
    "automatic differentiation",
    "アルゴリズム微分",
    "Bratu",
    "JVP",
    "forward mode",
    "前進モード",
    "双対数",
    "nma-method-automatic-differentiation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Automatic differentiation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-automatic-differentiation",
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

# Automatic differentiation

Metadata record describing an atlas method resource. A shared foundation for the chain rule, forward/reverse modes and JVPs, with analytic, finite-difference and forward-AD verification on the same Bratu equation. Additional fixed examples: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products. See each release for assumptions and checked scope. Additional fixed examples: Original reverse-mode VJP and JVP/VJP duality, Hessian-vector products and fixed-state versus implicit derivatives, Derivative scope at kinks, branches and stopping decisions. See each release for assumptions and checked scope. Limited to educational real forward mode and small dense-Newton Bratu comparisons. Reverse mode, HVPs and matrix-free Newton–Krylov remain explanatory only. A separate dedicated supplement verifies implicit sensitivities and discrete adjoints. Additional fixed examples: An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee. The preceding limitations describe earlier editions. This additional release: Not a general NumPy/JAX replacement or complex AD system. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.

## Identity and scope

- Card ID: nma-method-automatic-differentiation
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/129
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

自動微分

共通基盤として連鎖律・前進／逆モード・JVPを学び、同じBratu方程式で解析微分・有限差分・前進モード自動微分を検証する。 追加固定例：解析・中央差分・方向ADによるJacobian不要Newton–Krylov。条件と検証範囲は各配布版で確認してください。 追加固定例：独自逆モードVJPとJVP/VJP双対性、HVPと状態固定・陰関数全微分の区別、非滑らか点・分岐・停止条件の微分範囲。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
