---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Existing releases: Approximate two Cartesian velocity components with bilinear(r,theta) basis functions for an annular variable-viscosity stress BVP. Assemble the exact polar Jacobian,physical gradients and coupled strain weak form. Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: Mapped Q1 vector BVP on this annulus only; not P1,general quadrilaterals,an r0 axis,pressure/incompressibility or nonlinear Navier–Stokes. FixedNr8/16/32,Ntheta2Nr checks are not broad certification. Additional fixed examples: One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
      "ja": "既存配布版：極座標(r,θ)の双線形基底でCartesian速度2成分を近似し、円環の可変粘性応力発散BVPを解く。正確なrのJacobian、物理勾配、結合したひずみ弱形式を組み立てる。 追加固定例：回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "q1-fem",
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
      "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
      "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
    },
    "original_metadata_description": {
      "en": "Existing releases: Approximate two Cartesian velocity components with bilinear(r,theta) basis functions for an annular variable-viscosity stress BVP. Assemble the exact polar Jacobian,physical gradients and coupled strain weak form. Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
      "ja": "既存配布版：極座標(r,θ)の双線形基底でCartesian速度2成分を近似し、円環の可変粘性応力発散BVPを解く。正確なrのJacobian、物理勾配、結合したひずみ弱形式を組み立てる。 追加固定例：回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "Q1 FEM",
          "bilinear finite elements",
          "双線形有限要素法",
          "mapped Q1",
          "Q1有限要素法"
        ],
        "assumptions": [
          "Bilinear basis in(r,theta) with exact polar geometry Jacobian r,1<=r<=2,periodic theta.",
          "Unknowns are two Cartesian velocity components; lambda0 variable-mu linear stress-divergence BVP.",
          "Physical-gradient transform and engineering-strain block weak form explicitly derived in references/README.md."
        ],
        "assumptions_ja": [
          "1≤r≤2の円環、θ周期。基底は(r,θ)でQ1、正確な極座標Jacobian rを使う。",
          "未知数はCartesian速度2成分。λ=0、μ=1+r²/5の線形応力発散BVP。",
          "物理勾配とengineering strainの結合弱形式をreferences/README.mdで明示。"
        ],
        "batch28_existing_variant_labels": true,
        "boundary_conditions": "Zero Cartesian Dirichlet data on r1 and r2; periodic theta. Physical outward traction is measured,not prescribed.",
        "boundary_conditions_ja": "r1/r2でCartesian速度を零Dirichlet、θ周期。外向きの物理牽引力は測定し、境界値として課していない。",
        "code_mapping_scope": "Supplemental annular-viscous-mms release only; no claim that the common P1 module implements Q1. Additional scalar full-tensor Cartesian Q1 is supplied separately by coefficient-diffusion; all original annular assumptions remain scoped to the original release.",
        "code_modules": [],
        "depth_additional_releases": [
          {
            "case_ids": [
              "rotated-anisotropic-diffusion"
            ],
            "edition": "2026-11-23",
            "group": "coefficient-diffusion"
          }
        ],
        "depth_release": {
          "case_ids": [
            "annular-viscous-mms"
          ],
          "edition": "2026-11-23",
          "group": "mesh-boundary"
        },
        "depth_scope": {
          "en": "Mapped polarQ1 couples both Cartesian components of variable-viscosity stress. Fixed cases check exact curved geometry,inner/outer physical traction,nonzero net force,work and MMS errors.",
          "ja": "円環の極座標Q1でCartesian2成分の可変粘性応力を結合。正確な曲線Jacobian、内外の物理牽引力、非零全境界力、仕事と製造解誤差を固定入力で比較します。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "q1-fem",
        "limitations": {
          "en": "Limits of existing releases: Mapped Q1 vector BVP on this annulus only; not P1,general quadrilaterals,an r0 axis,pressure/incompressibility or nonlinear Navier–Stokes. FixedNr8/16/32,Ntheta2Nr checks are not broad certification. Additional fixed examples: One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
          "ja": "既存配布版の制約：指定円環のmapped Q1ベクトルBVPだけ。P1、一般四辺形・軸r0・圧力/非圧縮拘束・非線形Navier–Stokesではない。Nr8/16/32,Nθ2Nrの固定検査を一般認証へ拡張しない。 今回の追加固定例：指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
        },
        "metadata_review": {
          "level": "Actual mapped Q1 source and engineering-strain weak form independently inspected; numerical execution/receipts remain attached to the supplemental release.",
          "on": "2026-11-23",
          "supplemental_review": {
            "level": "Frozen fixed-input source,independent review,actual pytest/main and independently extracted ZIP; see each new release for exact reference independence and failed-attempt history.",
            "on": "2026-11-23"
          }
        },
        "name": {
          "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
          "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
        },
        "origin": "curated-mapped-q1-vector-bvp",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/spatial-assembly-steps/#q1-fem",
          "ja": "/numerical-methods-atlas/ja/read/spatial-assembly-steps/#q1-fem"
        },
        "references": [
          {
            "kind": "official-documentation",
            "label": "MFEM developers. Example2: Linear Elasticity.",
            "role": "stress-and-weak-form",
            "scope": "Example2 stress sigma=lambda div(u)I+mu(grad(u)+grad(u)^T), weak formulation and traction conventions inspected. Use lambda0 as a linear vector viscous BVP; manufactured fields are derived here. MFEM not executed or copied.",
            "supports": {
              "en": "Supports the lambda0 symmetric-stress weak form. The mapped Q1 discretization and MMS are independently derived; MFEM was not run.",
              "ja": "σ=λdiv(u)I+μ(∇u+∇uᵀ)のλ=0で応力弱形式を確認。本例のQ1写像と製造場は独自に導出し、MFEMは実行していません。"
            },
            "url": "https://mfem.org/examples/",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "selected-official-equations",
              "locator": "Example2 governing stress,weak form and traction conventions; selected equations only.",
              "url": "https://mfem.org/examples/"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Existing releases: Approximate two Cartesian velocity components with bilinear(r,theta) basis functions for an annular variable-viscosity stress BVP. Assemble the exact polar Jacobian,physical gradients and coupled strain weak form. Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
          "ja": "既存配布版：極座標(r,θ)の双線形基底でCartesian速度2成分を近似し、円環の可変粘性応力発散BVPを解く。正確なrのJacobian、物理勾配、結合したひずみ弱形式を組み立てる。 追加固定例：回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
                "ja": "指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
              }
            ],
            "release": {
              "case_ids": [
                "rotated-anisotropic-diffusion"
              ],
              "edition": "2026-11-23",
              "group": "coefficient-diffusion"
            },
            "scope": {
              "en": "Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
              "ja": "追加固定例：回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless fixed annulus. In dimensional form traction has scale mu*U/L and body force mu*U/L².",
        "units_ja": "固定円環は無次元。次元を与えるなら牽引力の尺度はμU/L、体積力はμU/L²。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/151",
        "record_sha256": "bee9d9899f3744066847d91c35bd38d3f2ab9355b33711990cc06d607d1829bd",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/spatial-assembly-steps/#q1-fem",
      "ja": "/numerical-methods-atlas/ja/read/spatial-assembly-steps/#q1-fem"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Existing releases: Approximate two Cartesian velocity components with bilinear(r,theta) basis functions for an annular variable-viscosity stress BVP. Assemble the exact polar Jacobian,physical gradients and coupled strain weak form. Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: Mapped Q1 vector BVP on this annulus only; not P1,general quadrilaterals,an r0 axis,pressure/incompressibility or nonlinear Navier–Stokes. FixedNr8/16/32,Ntheta2Nr checks are not broad certification. Additional fixed examples: One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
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
      "title": "Q1 FEM for scalar diffusion and mapped vector BVPs",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-q1-fem"
    },
    "coverage": "Resource metadata for method q1-fem. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_q1_fem.md",
        "id": {
          "type": "local",
          "value": "nma-method-q1-fem-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Existing releases: Approximate two Cartesian velocity components with bilinear(r,theta) basis functions for an annular variable-viscosity stress BVP. Assemble the exact polar Jacobian,physical gradients and coupled strain weak form. Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: Mapped Q1 vector BVP on this annulus only; not P1,general quadrilaterals,an r0 axis,pressure/incompressibility or nonlinear Navier–Stokes. FixedNr8/16/32,Ntheta2Nr checks are not broad certification. Additional fixed examples: One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
        "keywords": [
          "method",
          "q1-fem",
          "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）",
          "Q1 FEM for scalar diffusion and mapped vector BVPs",
          "Q1 FEM",
          "bilinear finite elements",
          "双線形有限要素法",
          "mapped Q1",
          "Q1有限要素法",
          "nma-method-q1-fem"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Q1 FEM for scalar diffusion and mapped vector BVPs",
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
  "id": "nma-method-q1-fem",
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
    "q1-fem",
    "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）",
    "Q1 FEM for scalar diffusion and mapped vector BVPs",
    "Q1 FEM",
    "bilinear finite elements",
    "双線形有限要素法",
    "mapped Q1",
    "Q1有限要素法",
    "nma-method-q1-fem"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Q1 FEM for scalar diffusion and mapped vector BVPs",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-q1-fem",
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

# Q1 FEM for scalar diffusion and mapped vector BVPs

Metadata record describing an atlas method resource. Existing releases: Approximate two Cartesian velocity components with bilinear(r,theta) basis functions for an annular variable-viscosity stress BVP. Assemble the exact polar Jacobian,physical gradients and coupled strain weak form. Additional fixed examples: Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: Mapped Q1 vector BVP on this annulus only; not P1,general quadrilaterals,an r0 axis,pressure/incompressibility or nonlinear Navier–Stokes. FixedNr8/16/32,Ntheta2Nr checks are not broad certification. Additional fixed examples: One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.

## Identity and scope

- Card ID: nma-method-q1-fem
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/151
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）

既存配布版：極座標(r,θ)の双線形基底でCartesian速度2成分を近似し、円環の可変粘性応力発散BVPを解く。正確なrのJacobian、物理勾配、結合したひずみ弱形式を組み立てる。 追加固定例：回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
