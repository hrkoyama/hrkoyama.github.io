---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Wall manufactured solution: polynomial velocity and separate pressure operator\". Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure. Manufactured fields with independent analytic differentiation, not an independent flow engine. Pressure is eliminated from streamfunction evolution, so no pressure gauge applies there; pressure-operator verification remains separate. Model identifier: forced-incompressible. Reference formula: psi*=8 f(x)f(y),f(z)=z²(1−z)²; s=u*omega*_x+v*omega*_y−nu*Delta omega*. Separate: p_op=x²+y²+sin(pi*x)sin(pi*y). Published parameters: {\"amplitude\": 8.0, \"nodes\": [17, 33, 65], \"pressure_operator\": \"separate nonzero Dirichlet manufactured Poisson/gradient\", \"viscosity\": 0.01}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "wall-mms",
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
      "en": "Wall manufactured solution: polynomial velocity and separate pressure operator",
      "ja": "壁面製造解：多項式速度と独立した圧力演算子"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution wall-mms. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure.",
          "ja": "単位正方形・ν.01・滑りなし、ψ*=8x²(1−x)²y²(1−y)²、u*=ψ*y、v*=−ψ*x、ω*=−Δψ*。連続の渦度式からs=u*ω*x+v*ω*y−νΔω*を構成し、独立の係数行列微分と照合します。PDE計算の壁渦度はキャビティと同じThom式で、厳密値を注入しません。p_op=x²+y²+sinπx sinπyの非零Dirichlet Poisson・勾配は別の演算子問題で、流れに結合した圧力やキャビティ圧力ではありません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ],
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Official Sandia/OSTI record and primary report printed12 at UNT read for MMS plus mesh refinement. No whole-report audit. Our quartic polynomial and pressure field are newly constructed.",
            "role": "primary-research-reference",
            "title": "Kambiz Salari and Patrick Knupp (2000), Code Verification by the Method of Manufactured Solutions",
            "url": "https://www.sandia.gov/research/publications/details/code-verification-by-the-method-of-manufactured-solutions-2000-06-01/"
          }
        ],
        "components": [
          "u",
          "v",
          "psi",
          "omega"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "psi*=8 f(x)f(y),f(z)=z²(1−z)²; s=u*omega*_x+v*omega*_y−nu*Delta omega*. Separate: p_op=x²+y²+sin(pi*x)sin(pi*y).",
        "id": "wall-mms",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "forced-incompressible",
        "parameters": {
          "amplitude": 8.0,
          "nodes": [
            17,
            33,
            65
          ],
          "pressure_operator": "separate nonzero Dirichlet manufactured Poisson/gradient",
          "viscosity": 0.01
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-wall-flow/#wall-manufactured",
          "ja": "/numerical-methods-atlas/ja/read/validation-wall-flow/#wall-manufactured"
        },
        "reference_scope": "Manufactured fields with independent analytic differentiation, not an independent flow engine. Pressure is eliminated from streamfunction evolution, so no pressure gauge applies there; pressure-operator verification remains separate.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=ja"
                },
                "id": "wall-manufactured",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Nonperiodic wall MMS: velocity, shear and pressure operator",
                  "ja": "非周期壁面の製造解：速度・剪断・圧力演算子"
                },
                "scope": {
                  "en": "Apply analytic forcing to the same wall-bounded2D solver, measuring grid convergence of velocity/streamfunction and actual wall-vorticity/shear errors. A separate nonzero-Dirichlet manufactured pressure verifies Poisson and boundary-gradient operators.",
                  "ja": "キャビティと同じ壁条件付き2Dソルバーに解析外力を与え、速度と流れ関数の格子収束、壁渦度・壁剪断の誤差を測ります。別の非零Dirichlet圧力製造解でPoisson・勾配の境界演算子も検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=ja"
            },
            "id": "wall-manufactured",
            "image": {
              "caption": {
                "en": "Computed finest manufactured-flow streamlines and velocity error, using the same Thom closure as the cavity without exact wall-vorticity injection.",
                "ja": "実計算した最細の製造流れの流線と速度誤差。厳密壁渦度を注入せず、キャビティと同じThom閉鎖を使います。"
              },
              "height": 901,
              "sha256": "edb1f81d131734b64f5056b10209f6a93ba3e8148ea6d5f50bcd9af312acf4d7",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured-preview.png",
              "width": 1040
            },
            "name": {
              "en": "Manufactured incompressible flow with nonperiodic walls",
              "ja": "非周期壁面の製造非圧縮流"
            },
            "note": {
              "en": "Thom wall vorticity has first-order local truncation; publish observed shear rates without promising second order. Pressure is eliminated from streamfunction evolution, so a pressure gauge is inapplicable. The separate operator MMS does not verify cavity pressure, traction boundaries or MAC projection. Independent polynomial differentiation is distinct from comparison with an independent flow solver.",
              "ja": "Thomの壁渦度局所打切りは一次で、壁剪断の二次精度は主張せず観測次数を示します。流れ関数の発展では圧力を消去するためゲージは該当しません。圧力診断は独立した演算子製造問題であり、キャビティの圧力・応力境界やMAC射影の検証ではありません。多項式の別微分は独立な流体ソルバーとの比較とは区別します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.sandia.gov/research/publications/details/code-verification-by-the-method-of-manufactured-solutions-2000-06-01/"
        ],
        "title": {
          "en": "Wall manufactured solution: polynomial velocity and separate pressure operator",
          "ja": "壁面製造解：多項式速度と独立した圧力演算子"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/wall-manufactured/?lang=en#wall-manufactured-en-measurements",
          "ja": "/numerical-methods-atlas/validation/wall-manufactured/?lang=ja#wall-manufactured-ja-measurements"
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
        "pointer": "/cases/30",
        "record_sha256": "5562d8d0f79a230545720c87cd90b5e0d0eb06d4edad66dccc9f8e00af6183f5",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-wall-flow/#wall-manufactured",
      "ja": "/numerical-methods-atlas/ja/read/validation-wall-flow/#wall-manufactured"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Wall manufactured solution: polynomial velocity and separate pressure operator\". Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure. Manufactured fields with independent analytic differentiation, not an independent flow engine. Pressure is eliminated from streamfunction evolution, so no pressure gauge applies there; pressure-operator verification remains separate. Model identifier: forced-incompressible. Reference formula: psi*=8 f(x)f(y),f(z)=z²(1−z)²; s=u*omega*_x+v*omega*_y−nu*Delta omega*. Separate: p_op=x²+y²+sin(pi*x)sin(pi*y). Published parameters: {\"amplitude\": 8.0, \"nodes\": [17, 33, 65], \"pressure_operator\": \"separate nonzero Dirichlet manufactured Poisson/gradient\", \"viscosity\": 0.01}.",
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
      "title": "Wall manufactured solution: polynomial velocity and separate pressure operator",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-wall-mms"
    },
    "coverage": "Resource metadata for reference-solution wall-mms. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_wall_mms.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-wall-mms-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Wall manufactured solution: polynomial velocity and separate pressure operator\". Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure. Manufactured fields with independent analytic differentiation, not an independent flow engine. Pressure is eliminated from streamfunction evolution, so no pressure gauge applies there; pressure-operator verification remains separate. Model identifier: forced-incompressible. Reference formula: psi*=8 f(x)f(y),f(z)=z²(1−z)²; s=u*omega*_x+v*omega*_y−nu*Delta omega*. Separate: p_op=x²+y²+sin(pi*x)sin(pi*y). Published parameters: {\"amplitude\": 8.0, \"nodes\": [17, 33, 65], \"pressure_operator\": \"separate nonzero Dirichlet manufactured Poisson/gradient\", \"viscosity\": 0.01}.",
        "keywords": [
          "reference-solution",
          "wall-mms",
          "壁面製造解：多項式速度と独立した圧力演算子",
          "Wall manufactured solution: polynomial velocity and separate pressure operator",
          "nma-reference-solution-wall-mms"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Wall manufactured solution: polynomial velocity and separate pressure operator",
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
  "id": "nma-reference-solution-wall-mms",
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
    "wall-mms",
    "壁面製造解：多項式速度と独立した圧力演算子",
    "Wall manufactured solution: polynomial velocity and separate pressure operator",
    "nma-reference-solution-wall-mms"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Wall manufactured solution: polynomial velocity and separate pressure operator",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-wall-mms",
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

# Wall manufactured solution: polynomial velocity and separate pressure operator

NaN metadata entry for the reference solution "Wall manufactured solution: polynomial velocity and separate pressure operator". Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure. Manufactured fields with independent analytic differentiation, not an independent flow engine. Pressure is eliminated from streamfunction evolution, so no pressure gauge applies there; pressure-operator verification remains separate. Model identifier: forced-incompressible. Reference formula: psi*=8 f(x)f(y),f(z)=z²(1−z)²; s=u*omega*_x+v*omega*_y−nu*Delta omega*. Separate: p_op=x²+y²+sin(pi*x)sin(pi*y). Published parameters: {"amplitude": 8.0, "nodes": [17, 33, 65], "pressure_operator": "separate nonzero Dirichlet manufactured Poisson/gradient", "viscosity": 0.01}.

## Identity and scope

- Card ID: nma-reference-solution-wall-mms
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/30
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

壁面製造解：多項式速度と独立した圧力演算子



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
