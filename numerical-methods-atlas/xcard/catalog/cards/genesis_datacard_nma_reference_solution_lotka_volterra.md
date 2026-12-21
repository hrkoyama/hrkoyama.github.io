---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Lotka–Volterra invariant and positivity\". Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant. Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity. Reference type: numerical-reference. Model identifier: bio-lotka-volterra. Reference formula: \\dot x=x(1-y),\\quad\\dot y=y(x-1),\\quad(x(0),y(0))=(1.2,0.8),\\quad0\\le t\\le20;\\quad H(x,y)=x-\\log x+y-\\log y,\\quad\\frac{dH}{dt}=0\\quad(x>0,y>0);\\quad \\frac{d\\log x}{dt}=1-e^{\\log y},\\quad\\frac{d\\log y}{dt}=e^{\\log x}-1. Published parameters: {\"case_id\": \"lotka-volterra\", \"case_input_keys\": [\"LV_steps\"], \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fixed_biology\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "lotka-volterra",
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
      "en": "Lotka–Volterra invariant and positivity",
      "ja": "Lotka–Volterra不変量と正値性"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lotka-volterra. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant.",
          "ja": "無次元の捕食者・被食者系x′=x(1−y)、y′=y(x−1)、初期値(1.2,0.8)、0≤t≤20。正の象限で不変量H=x−log x+y−log yを評価します。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Selected extracted text pp3–6: normalized LV equations, equilibrium, periodic-orbit discussion and numerical illustration. No original Lotka/Volterra paper read.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected extracted text pp3–6: normalized LV equations, equilibrium, periodic-orbit discussion and numerical illustration. No original Lotka/Volterra paper read.",
            "review_level": "selected-primary-body",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 2011,
            "title": "Experiments in MATLAB, Chapter16: Predator-Prey Model",
            "url": "https://www.mathworks.com/content/dam/mathworks/mathworks-dot-com/moler/exm/chapters/predprey.pdf",
            "year_role": "document-version"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "\\dot x=x(1-y),\\quad\\dot y=y(x-1),\\quad(x(0),y(0))=(1.2,0.8),\\quad0\\le t\\le20;\\quad H(x,y)=x-\\log x+y-\\log y,\\quad\\frac{dH}{dt}=0\\quad(x>0,y>0);\\quad \\frac{d\\log x}{dt}=1-e^{\\log y},\\quad\\frac{d\\log y}{dt}=e^{\\log x}-1",
        "id": "lotka-volterra",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "bio-lotka-volterra",
        "parameters": {
          "case_id": "lotka-volterra",
          "case_input_keys": [
            "LV_steps"
          ],
          "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/fixed_biology",
            "member": "inputs.json",
            "registry_group": "small-models",
            "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-small-models/#lotka-volterra",
          "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#lotka-volterra"
        },
        "reference_scope": "Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=ja"
                },
                "id": "lotka-volterra",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "scope": {
                  "en": "Compare a positive orbit against an independently integrated log-coordinate reference.",
                  "ja": "正の軌道を独立な対数座標参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=ja"
            },
            "id": "lotka-volterra",
            "image": {
              "caption": {
                "en": "Compare a positive orbit against an independently integrated log-coordinate reference. This figure reads saved data only. Time, concentrations and populations do not define a spatial dimension. The rates are educational, not disease or experimental predictions.",
                "ja": "正の軌道を独立な対数座標参照と比較します。 保存値だけを描画します。 時間・濃度・個体数の軸は空間次元ではありません。率は教育用で疾病・実験予測ではありません。"
              },
              "height": 1057,
              "sha256": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/lotka-volterra-preview.png",
              "width": 1634
            },
            "name": {
              "en": "Lotka–Volterra invariant and positivity",
              "ja": "Lotka–Volterra不変量と正値性"
            },
            "note": {
              "en": "This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
              "ja": "1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.mathworks.com/content/dam/mathworks/mathworks-dot-com/moler/exm/chapters/predprey.pdf"
        ],
        "title": {
          "en": "Lotka–Volterra invariant and positivity",
          "ja": "Lotka–Volterra不変量と正値性"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lotka-volterra/?lang=en#lotka-volterra-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lotka-volterra/?lang=ja#lotka-volterra-ja-measurements"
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
        "pointer": "/cases/113",
        "record_sha256": "51fe39bcb5382cf24ecf3f67c0a71352bcf55a56f77431879be0091121edc200",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-small-models/#lotka-volterra",
      "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#lotka-volterra"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Lotka–Volterra invariant and positivity\". Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant. Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity. Reference type: numerical-reference. Model identifier: bio-lotka-volterra. Reference formula: \\dot x=x(1-y),\\quad\\dot y=y(x-1),\\quad(x(0),y(0))=(1.2,0.8),\\quad0\\le t\\le20;\\quad H(x,y)=x-\\log x+y-\\log y,\\quad\\frac{dH}{dt}=0\\quad(x>0,y>0);\\quad \\frac{d\\log x}{dt}=1-e^{\\log y},\\quad\\frac{d\\log y}{dt}=e^{\\log x}-1. Published parameters: {\"case_id\": \"lotka-volterra\", \"case_input_keys\": [\"LV_steps\"], \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fixed_biology\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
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
      "title": "Lotka–Volterra invariant and positivity",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lotka-volterra"
    },
    "coverage": "Resource metadata for reference-solution lotka-volterra. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lotka_volterra.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lotka-volterra-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Lotka–Volterra invariant and positivity\". Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant. Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity. Reference type: numerical-reference. Model identifier: bio-lotka-volterra. Reference formula: \\dot x=x(1-y),\\quad\\dot y=y(x-1),\\quad(x(0),y(0))=(1.2,0.8),\\quad0\\le t\\le20;\\quad H(x,y)=x-\\log x+y-\\log y,\\quad\\frac{dH}{dt}=0\\quad(x>0,y>0);\\quad \\frac{d\\log x}{dt}=1-e^{\\log y},\\quad\\frac{d\\log y}{dt}=e^{\\log x}-1. Published parameters: {\"case_id\": \"lotka-volterra\", \"case_input_keys\": [\"LV_steps\"], \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fixed_biology\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "lotka-volterra",
          "Lotka–Volterra不変量と正値性",
          "Lotka–Volterra invariant and positivity",
          "nma-reference-solution-lotka-volterra"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Lotka–Volterra invariant and positivity",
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
  "id": "nma-reference-solution-lotka-volterra",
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
    "lotka-volterra",
    "Lotka–Volterra不変量と正値性",
    "Lotka–Volterra invariant and positivity",
    "nma-reference-solution-lotka-volterra"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Lotka–Volterra invariant and positivity",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lotka-volterra",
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

# Lotka–Volterra invariant and positivity

NaN metadata entry for the reference solution "Lotka–Volterra invariant and positivity". Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant. Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity. Reference type: numerical-reference. Model identifier: bio-lotka-volterra. Reference formula: \dot x=x(1-y),\quad\dot y=y(x-1),\quad(x(0),y(0))=(1.2,0.8),\quad0\le t\le20;\quad H(x,y)=x-\log x+y-\log y,\quad\frac{dH}{dt}=0\quad(x>0,y>0);\quad \frac{d\log x}{dt}=1-e^{\log y},\quad\frac{d\log y}{dt}=e^{\log x}-1. Published parameters: {"case_id": "lotka-volterra", "case_input_keys": ["LV_steps"], "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/fixed_biology", "member": "inputs.json", "registry_group": "small-models", "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-lotka-volterra
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/113
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Lotka–Volterra不変量と正値性



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
