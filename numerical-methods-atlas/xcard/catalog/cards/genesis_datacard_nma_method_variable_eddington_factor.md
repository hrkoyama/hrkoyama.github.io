---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Compute f=Kxx/E from angular transport and iterate a separate closed moment solve, checked on a small fixed periodic scattering problem. Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.",
      "ja": "角度輸送から因子f=Kxx/Eを求め、別のモーメント方程式を閉じて反復します。周期散乱場の小さな固定例で確認します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "variable-eddington-factor",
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
      "en": "Variable Eddington factor (1D VEF)",
      "ja": "可変Eddington因子（1D VEF）"
    },
    "original_metadata_description": {
      "en": "Compute f=Kxx/E from angular transport and iterate a separate closed moment solve, checked on a small fixed periodic scattering problem.",
      "ja": "角度輸送から因子f=Kxx/Eを求め、別のモーメント方程式を閉じて反復します。周期散乱場の小さな固定例で確認します。"
    },
    "records": [
      {
        "aliases": [
          "VEF",
          "variable Eddington factor",
          "可変エディントン因子",
          "quasidiffusion",
          "準拡散法"
        ],
        "assumptions": [
          "Static steady grey unit-periodic interval; dimensionless st=4, ss=3, sa=1 and c=1. q=1+0.3 cos(2pi x), sampled as point values at x_i=i/N. Angular averages use (1/2) integral I dmu."
        ],
        "assumptions_ja": [
          "静止・定常・灰色の単位周期区間。無次元でσt=4、σs=3、σa=1、c=1。q=1+0.3 cos(2πx)、x_i=i/Nの点値です。角度平均は(1/2)∫I dμで規格化します。"
        ],
        "boundary_conditions": "Periodic unit domain; point nodes i/N and shared normal faces (i+1/2)/N.",
        "code_mapping_scope": "Executable source and tests belong to the scoped depth release, not the shared numart module inventory.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "vef-fourier-scattering1d"
          ],
          "edition": "2026-11-26",
          "group": "variable-eddington-controls"
        },
        "depth_scope": {
          "en": "Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference.",
          "ja": "形式的な角度輸送と独立なモーメント方程式を反復結合し、位置で変わる因子fを閉形式参照と比較します。"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "variable-eddington-factor",
        "limitations": {
          "en": "Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.",
          "ja": "図の横軸xと角度余弦μは2つの空間次元ではありません。周期・一様係数の教育例で、流入境界、時間発展、物質・流体結合、非線形FLD、一般AP性や速度向上は検証しません。"
        },
        "metadata_review": {
          "level": "selected-primary-equations-and-fixed-analytic-response-controls",
          "on": "2026-11-26"
        },
        "name": {
          "en": "Variable Eddington factor (1D VEF)",
          "ja": "可変Eddington因子（1D VEF）"
        },
        "origin": "reviewed-scoped-extension",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/variable-eddington/#model",
          "ja": "/numerical-methods-atlas/ja/read/variable-eddington/#model"
        },
        "references": [
          {
            "label": "On the Use of Variable Eddington Factors in Non-LTE Stellar Atmospheres Computations",
            "scope": "Publisher title/authors/date/DOI and abstract. Establishes historical variable-factor iteration and grey example. Limits: Original scannedPDF fetch failed; original equations, full tests and non-LTE calculations are unread and must not be claimed reproduced.",
            "url": "https://academic.oup.com/mnras/article/149/1/65/2604466"
          },
          {
            "label": "High-Order Mixed Finite Element Variable Eddington Factor Methods",
            "scope": "Section2, PDFpp3–4: transport Eq1, moment equations Eq2, angular tensor and boundary factor Eq3, fixed-point steps. Introduction on independent spatial discretizations also read. Limits: No claim of full59page reading, high-order mixedFEM reproduction, curved-mesh, multigrid or scalability validation.",
            "url": "https://arxiv.org/pdf/2301.04758"
          },
          {
            "label": "A Family of Independent Variable Eddington Factor Methods with Efficient Preconditioned Iterative Solvers",
            "scope": "Introduction PDFpp1–3 on independent HO/LO discretizations, finite-mesh moment differences and conservation; no numerical tables adopted. Limits: No claim of reproducing high-orderDG, preconditioner performance or large-mesh studies.",
            "url": "https://arxiv.org/pdf/2111.12255"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Compute f=Kxx/E from angular transport and iterate a separate closed moment solve, checked on a small fixed periodic scattering problem.",
          "ja": "角度輸送から因子f=Kxx/Eを求め、別のモーメント方程式を閉じて反復します。周期散乱場の小さな固定例で確認します。"
        },
        "test_files": [],
        "units": "Dimensionless c=1; normalized angular measure dOmega/(4pi)."
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/169",
        "record_sha256": "5bd3d4794c78ca83a16afc9464ef7e1de33d359a73f52e80980a00120837f25b",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/variable-eddington/#model",
      "ja": "/numerical-methods-atlas/ja/read/variable-eddington/#model"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Compute f=Kxx/E from angular transport and iterate a separate closed moment solve, checked on a small fixed periodic scattering problem. Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.",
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
      "title": "Variable Eddington factor (1D VEF)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-variable-eddington-factor"
    },
    "coverage": "Resource metadata for method variable-eddington-factor. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_variable_eddington_factor.md",
        "id": {
          "type": "local",
          "value": "nma-method-variable-eddington-factor-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Compute f=Kxx/E from angular transport and iterate a separate closed moment solve, checked on a small fixed periodic scattering problem. Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.",
        "keywords": [
          "method",
          "variable-eddington-factor",
          "可変Eddington因子（1D VEF）",
          "Variable Eddington factor (1D VEF)",
          "VEF",
          "variable Eddington factor",
          "可変エディントン因子",
          "quasidiffusion",
          "準拡散法",
          "nma-method-variable-eddington-factor"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Variable Eddington factor (1D VEF)",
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
  "id": "nma-method-variable-eddington-factor",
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
    "variable-eddington-factor",
    "可変Eddington因子（1D VEF）",
    "Variable Eddington factor (1D VEF)",
    "VEF",
    "variable Eddington factor",
    "可変エディントン因子",
    "quasidiffusion",
    "準拡散法",
    "nma-method-variable-eddington-factor"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Variable Eddington factor (1D VEF)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-variable-eddington-factor",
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

# Variable Eddington factor (1D VEF)

Metadata record describing an atlas method resource. Compute f=Kxx/E from angular transport and iterate a separate closed moment solve, checked on a small fixed periodic scattering problem. Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.

## Identity and scope

- Card ID: nma-method-variable-eddington-factor
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/169
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

可変Eddington因子（1D VEF）

角度輸送から因子f=Kxx/Eを求め、別のモーメント方程式を閉じて反復します。周期散乱場の小さな固定例で確認します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
