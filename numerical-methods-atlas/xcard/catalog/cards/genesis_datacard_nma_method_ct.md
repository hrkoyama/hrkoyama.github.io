---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Read about Constrained transport / CT, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
      "ja": "「制約輸送法／CT」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "ct",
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
      "en": "Constrained transport / CT",
      "ja": "制約輸送法／CT"
    },
    "original_metadata_description": {
      "en": "Read about Constrained transport / CT, follow the original references and inspect related educational code and checks.",
      "ja": "「制約輸送法／CT」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "records": [
      {
        "aliases": [
          "CT法",
          "constrained transport",
          "制約輸送",
          "制約輸送法"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "mhd",
          "hlld",
          "mhd_tests"
        ],
        "depth_additional_releases": [
          {
            "case_ids": [
              "ct-glm-smooth-convergence",
              "ct-glm-ot-convergence",
              "ct-glm-constraint-control"
            ],
            "edition": "2026-11-22",
            "group": "mhd-convergence"
          },
          {
            "case_ids": [
              "magnetic-loop-independent",
              "postshock-orszag-tang"
            ],
            "edition": "2026-11-24",
            "group": "mhd-transport"
          }
        ],
        "depth_previous_status": "educational-example",
        "depth_release": {
          "case_ids": [
            "ct-glm-independent"
          ],
          "edition": "2026-11-22",
          "group": "mhd"
        },
        "depth_scope": {
          "en": "Orszag–Tang: CT, GLM and independent Athena++: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence. Orszag–Tang: matched CT/GLM and converged independent references: Run CT/GLM with the same OT initial cell averages and dt sequence, comparing with separately executed Athena++ references whose mesh/time sensitivities are separated. Initial-constraint preservation by CT and active GLM cleaning: nonphysical control: Intentionally begin with the same non-solenoidal cell B, checking that CT does not remove the initial defect and calibrating GLM’s B/psi response. This diagnostic adds no physical problem. Additional actual2D magnetic-loop and postshock Orszag–Tang use edge EMFs and face-field CT updates. Separately check divergence/energy against finite-grid independent Athena references.",
          "ja": "Orszag–Tang：CT・GLMと独立Athena++比較: 同じ周期Orszag–Tang初期値で、CTとGLMの密度・磁場、保存量、div Bを測り、別に実行したAthena++と比較します。 CT・GLM：移動する磁気静力学平衡の格子・時間収束: 非零の磁気力と圧力勾配が釣り合う構成厳密解を使い、同じ初期セル状態・流束の速度上界・刻み列でCT/GLMを比較します。 Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束: 同じOT初期セル平均と同じdt列でCT/GLMを計算し、別に実行したAthena++の格子・時間感度を分離した参照と比較します。 CTの初期制約保持とGLMの能動的cleaning：非物理診断対照: 故意にdiv B≠0とした同じcell磁場で、CTが初期違反を除去しないこととGLMのB/ψ応答を確認します。物理問題数へ加算しない診断対照です。 追加の実際の2D磁場ループと衝撃波形成後Orszag–Tangで、edge EMFとface磁場のCT更新を使用。独立Athenaの有限格子参照と発散・エネルギーを別々に確認します。"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "ct",
        "limitations": {
          "en": "See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
          "ja": "対象方程式・境界条件・検証の範囲は解説章と各コードを確認してください。教育用例は汎用ソルバーの完成を意味しません。"
        },
        "metadata_review": {
          "level": "scoped CT/GLM whole-discretization comparisons under matched controls, conserved-average exact solutions and independent Athena references; separate grid and time errors",
          "on": "2026-11-22"
        },
        "name": {
          "en": "Constrained transport / CT",
          "ja": "制約輸送法／CT"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/coupled-field-steps/#ct",
          "ja": "/numerical-methods-atlas/ja/read/coupled-field-steps/#ct"
        },
        "references": [
          {
            "label": "Small-scale structure of two-dimensional magnetohydrodynamic turbulence (1979)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1017/S002211207900210X"
          },
          {
            "label": "https://doi.org/10.1093/mnras/staa877",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1093/mnras/staa877"
          },
          {
            "label": "Simulation of magnetohydrodynamic flows: A constrained transport method (1988)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1086/166684"
          },
          {
            "label": "The ∇·B = 0 Constraint in Shock-Capturing Magnetohydrodynamics Codes (2000)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1006/jcph.2000.6519"
          },
          {
            "label": "Hyperbolic Divergence Cleaning for the MHD Equations (2002)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1006/jcph.2001.6961"
          },
          {
            "label": "A multi-state HLL approximate Riemann solver for ideal magnetohydrodynamics (2005)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/j.jcp.2005.02.017"
          },
          {
            "label": "An upwind differencing scheme for the equations of ideal magnetohydrodynamics (1988)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(88)90120-9"
          },
          {
            "label": "A second-order unsplit Godunov scheme for cell-centered MHD: The CTU-GLM scheme (2010)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://arxiv.org/abs/0911.3410"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Read about Constrained transport / CT, follow the original references and inspect related educational code and checks.",
          "ja": "「制約輸送法／CT」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
        },
        "test_files": [
          "test_hlld"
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
        "pointer": "/methods/63",
        "record_sha256": "65c9fa72b9e48b192f4a99b1b4d55b0477d6ad4c3430a14ac848db430177cb5e",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/coupled-field-steps/#ct",
      "ja": "/numerical-methods-atlas/ja/read/coupled-field-steps/#ct"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Read about Constrained transport / CT, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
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
      "title": "Constrained transport / CT",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-ct"
    },
    "coverage": "Resource metadata for method ct. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_ct.md",
        "id": {
          "type": "local",
          "value": "nma-method-ct-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Read about Constrained transport / CT, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
        "keywords": [
          "method",
          "ct",
          "制約輸送法／CT",
          "Constrained transport / CT",
          "CT法",
          "constrained transport",
          "制約輸送",
          "制約輸送法",
          "nma-method-ct"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Constrained transport / CT",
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
  "id": "nma-method-ct",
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
    "ct",
    "制約輸送法／CT",
    "Constrained transport / CT",
    "CT法",
    "constrained transport",
    "制約輸送",
    "制約輸送法",
    "nma-method-ct"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Constrained transport / CT",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-ct",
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

# Constrained transport / CT

Metadata record describing an atlas method resource. Read about Constrained transport / CT, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.

## Identity and scope

- Card ID: nma-method-ct
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/63
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

制約輸送法／CT

「制約輸送法／CT」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
