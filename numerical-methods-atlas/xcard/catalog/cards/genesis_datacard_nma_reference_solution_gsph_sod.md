---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Sod-type particle shock tube with Gaussian-convolution GSPH\". Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim. Reference type: semi-analytic. Model identifier: euler. Reference formula: U_t+F(U)_x=0,\\quad p=(\\gamma-1)\\rho e,\\quad\\gamma=1.4; V_{ij}^2(h)=\\frac{h^2}{4}\\left(\\frac{V_i-V_j}{r_{ij}}\\right)^2+\\left(\\frac{V_i+V_j}{2}\\right)^2,\\quad V_i=1/\\rho_i,\\quad h_i=\\eta m_i/\\rho_{\\rm smooth,i}. Published parameters: {\"case_id\": \"gsph-sod\", \"input_binding\": {\"json_pointer\": \"/groups/particle-gsph/cases/0\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "gsph-sod",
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
      "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
      "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution gsph-sod. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
          "ja": "Gaussianの線形比体積GSPH重なり積分、対称な可変h、独立な対Riemann解、反対称な全エネルギー交換を実装します。通常SPHへの星状態圧力の代入とは区別。再構築は1次に限定し、原著の3次/MUSCL実装や一般的な高精度は主張しません。"
        },
        "bounds": [
          [
            -1.0,
            1.0
          ]
        ],
        "citations": [
          {
            "full_text_read_by_integration_author": false,
            "note": "Author PDF selected passages in sections3.1.1/3.2/3.3/3.4 and4.1, equations48–52,66–67,79–85,94 and Figure6 caption. No new whole-paper audit. Gaussian convolution overlap, variableh approximation and matched pair energy are distinguished from substituting star pressure into ordinarySPH. Draft will use the linear specific-volume overlap and first-order pair reconstruction, not the paper cubic/MUSCL production variant. Variableh is the paper approximate formulation, not a rigorous grad-h variationalSPH scheme.",
            "read_scope": "Author PDF selected passages in sections3.1.1/3.2/3.3/3.4 and4.1, equations48–52,66–67,79–85,94 and Figure6 caption. No new whole-paper audit. Gaussian convolution overlap, variableh approximation and matched pair energy are distinguished from substituting star pressure into ordinarySPH.",
            "review_level": "selected-original-author-paper-sections-and-equations",
            "role": "numerical-method",
            "title": "Reformulation of Smoothed Particle Hydrodynamics with Riemann Solver",
            "url": "https://arxiv.org/pdf/astro-ph/0206401"
          }
        ],
        "components": [
          "density",
          "momentum",
          "total energy"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "U_t+F(U)_x=0,\\quad p=(\\gamma-1)\\rho e,\\quad\\gamma=1.4; V_{ij}^2(h)=\\frac{h^2}{4}\\left(\\frac{V_i-V_j}{r_{ij}}\\right)^2+\\left(\\frac{V_i+V_j}{2}\\right)^2,\\quad V_i=1/\\rho_i,\\quad h_i=\\eta m_i/\\rho_{\\rm smooth,i}",
        "id": "gsph-sod",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "euler",
        "parameters": {
          "case_id": "gsph-sod",
          "input_binding": {
            "json_pointer": "/groups/particle-gsph/cases/0",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#gsph-sod",
          "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#gsph-sod"
        },
        "reference_class": "semi-analytic",
        "reference_contract": {
          "class": "semi-analytic",
          "fixed_execution_scope": {
            "en": "Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
            "ja": "Gaussianの線形比体積畳み込み、対称な可変h、独立な対Riemann解と反対称な全エネルギー交換を持つGSPHです。通常SPHへp*を代入する代用ではありません。一次再構成に限定し、論文のcubic/MUSCLや一般精度を主張しません。"
          },
          "input_binding": {
            "json_pointer": "/groups/particle-gsph/cases/0",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          },
          "model_relation": "Continuous reference distinguished from the finite discretization.",
          "sampling": "Independent Riemann primitive point values at actual particle positions, norm weighted by m/rho in physicalx[-.4,.4] at t=.12. Stored coordinates[0,2) shift by-1. A second periodic interface cannot reach this window; not FV cell means."
        },
        "reference_scope": "Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sod/?lang=ja"
                },
                "id": "sod",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/sod.json",
                "kind": "common",
                "method_ids": [
                  "godunov",
                  "hllc"
                ],
                "name": {
                  "en": "Sod shock tube: Godunov-type update and self-similar reference",
                  "ja": "Sod衝撃波管：Godunov型更新と自己相似解"
                },
                "scope": {
                  "en": "Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.",
                  "ja": "γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=ja"
                },
                "id": "gsph-sod",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "gsph",
                  "sph"
                ],
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "scope": {
                  "en": "ActualInutsuka-linear-overlap variablehGSPH approximation withfirstorderpair states, comparedwithdistinctstandardSPHcontrol. Periodictwointerfaces; centralwindowbeforeouterwaves. Not cubic/MUSCLpaperreproduction or plainSPH-pressure-star surrogate.",
                  "ja": "Gaussian畳込みの線形比体積近似と対称な可変平滑化長を使う、限定GSPH粒子流体計算。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=ja"
            },
            "id": "sod",
            "image": {
              "caption": {
                "en": "Stored final-time numerical profile and reference.",
                "ja": "保存した最終時刻の数値波形と参照解。"
              },
              "height": 494,
              "sha256": "a9d8f817001a737123543672067c9e575e8e835b159c3507c187ce9d85a8141c",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/sod.png",
              "width": 832
            },
            "name": {
              "en": "Sod shock tube",
              "ja": "Sod衝撃波管"
            },
            "note": {
              "en": "Bind the fixed-input formula, reference, figure and executable code. Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
              "ja": "固定入力の式・参照・図と実行コードを対応付けます。 Gaussianの線形比体積畳み込み、対称な可変h、独立な対Riemann解と反対称な全エネルギー交換を持つGSPHです。通常SPHへp*を代入する代用ではありません。一次再構成に限定し、論文のcubic/MUSCLや一般精度を主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/astro-ph/0206401"
        ],
        "title": {
          "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
          "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/gsph-sod/?lang=en#gsph-sod-en-measurements",
          "ja": "/numerical-methods-atlas/validation/gsph-sod/?lang=ja#gsph-sod-ja-measurements"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/136",
        "record_sha256": "4150a6f951a7457fd865fc1e874ec2b8e74408bdb5d99a725303ffe7a35cdd8c",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#gsph-sod",
      "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#gsph-sod"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Sod-type particle shock tube with Gaussian-convolution GSPH\". Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim. Reference type: semi-analytic. Model identifier: euler. Reference formula: U_t+F(U)_x=0,\\quad p=(\\gamma-1)\\rho e,\\quad\\gamma=1.4; V_{ij}^2(h)=\\frac{h^2}{4}\\left(\\frac{V_i-V_j}{r_{ij}}\\right)^2+\\left(\\frac{V_i+V_j}{2}\\right)^2,\\quad V_i=1/\\rho_i,\\quad h_i=\\eta m_i/\\rho_{\\rm smooth,i}. Published parameters: {\"case_id\": \"gsph-sod\", \"input_binding\": {\"json_pointer\": \"/groups/particle-gsph/cases/0\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Sod-type particle shock tube with Gaussian-convolution GSPH",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gsph-sod"
    },
    "coverage": "Resource metadata for reference-solution gsph-sod. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_gsph_sod.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-gsph-sod-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Sod-type particle shock tube with Gaussian-convolution GSPH\". Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim. Reference type: semi-analytic. Model identifier: euler. Reference formula: U_t+F(U)_x=0,\\quad p=(\\gamma-1)\\rho e,\\quad\\gamma=1.4; V_{ij}^2(h)=\\frac{h^2}{4}\\left(\\frac{V_i-V_j}{r_{ij}}\\right)^2+\\left(\\frac{V_i+V_j}{2}\\right)^2,\\quad V_i=1/\\rho_i,\\quad h_i=\\eta m_i/\\rho_{\\rm smooth,i}. Published parameters: {\"case_id\": \"gsph-sod\", \"input_binding\": {\"json_pointer\": \"/groups/particle-gsph/cases/0\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "gsph-sod",
          "Gaussian畳込みGSPHによるSod型粒子衝撃管",
          "Sod-type particle shock tube with Gaussian-convolution GSPH",
          "nma-reference-solution-gsph-sod"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Sod-type particle shock tube with Gaussian-convolution GSPH",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-gsph-sod",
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
    "reference-solution",
    "gsph-sod",
    "Gaussian畳込みGSPHによるSod型粒子衝撃管",
    "Sod-type particle shock tube with Gaussian-convolution GSPH",
    "nma-reference-solution-gsph-sod"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Sod-type particle shock tube with Gaussian-convolution GSPH",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gsph-sod",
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

# Sod-type particle shock tube with Gaussian-convolution GSPH

NaN metadata entry for the reference solution "Sod-type particle shock tube with Gaussian-convolution GSPH". Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim. Reference type: semi-analytic. Model identifier: euler. Reference formula: U_t+F(U)_x=0,\quad p=(\gamma-1)\rho e,\quad\gamma=1.4; V_{ij}^2(h)=\frac{h^2}{4}\left(\frac{V_i-V_j}{r_{ij}}\right)^2+\left(\frac{V_i+V_j}{2}\right)^2,\quad V_i=1/\rho_i,\quad h_i=\eta m_i/\rho_{\rm smooth,i}. Published parameters: {"case_id": "gsph-sod", "input_binding": {"json_pointer": "/groups/particle-gsph/cases/0", "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-gsph-sod
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/136
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Gaussian畳込みGSPHによるSod型粒子衝撃管



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
