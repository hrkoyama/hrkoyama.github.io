---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.",
      "ja": "平面f-planeの線形波を実際の2D staggered C-gridでRK4時間発展します。連続分散と離散記号の参照を分け、質量・エネルギー・慣性振動・離散定常釣合いを確認します。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "linear-rotating-shallow-water",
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
      "en": "Linear rotating shallow-water equations",
      "ja": "線形回転浅水方程式"
    },
    "original_metadata_description": {
      "en": "Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.",
      "ja": "平面f-planeの線形波を実際の2D staggered C-gridでRK4時間発展します。連続分散と離散記号の参照を分け、質量・エネルギー・慣性振動・離散定常釣合いを確認します。"
    },
    "records": [
      {
        "chapter": "validation-moving-waves",
        "coverage_scope": "Periodic unit square,mode(1,2),height amplitude.01,N16/32/64,T.5, plus separate time refinement. No nonlinear shallow-water,spherical/global dynamics or Williamson test claim.",
        "execution_scope": {
          "en": "Periodic unit square,mode(1,2),height amplitude.01,N16/32/64,T.5, plus separate time refinement. No nonlinear shallow-water,spherical/global dynamics or Williamson test claim.",
          "ja": "周期単位正方形、モード(1,2)、高さ振幅.01、N16/32/64、T.5。独立時間系列を備えます。非線形浅水、球面・全球Williamson試験を実装したとはしません。"
        },
        "formula": [
          "\\eta_t+H(u_x+v_y)=0,\\qquad u_t-fv=-g\\eta_x,\\qquad v_t+fu=-g\\eta_y",
          "g=H=f=1,\\quad \\widetilde k=2\\sin(kh/2)/h,\\quad C=\\cos(kh/2)\\cos(lh/2)",
          "\\omega_h^2=f^2C^2+gH(\\widetilde k^2+\\widetilde l^2)"
        ],
        "group": "physical",
        "id": "linear-rotating-shallow-water",
        "name": {
          "en": "Linear rotating shallow-water equations",
          "ja": "線形回転浅水方程式"
        },
        "note": {
          "en": "Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.",
          "ja": "平面f-planeの線形波を実際の2D staggered C-gridでRK4時間発展します。連続分散と離散記号の参照を分け、質量・エネルギー・慣性振動・離散定常釣合いを確認します。"
        },
        "references": [
          {
            "author": "P. Korn and S. Danilov",
            "id": "korn-danilov-cgrid",
            "review_level": "selected-primary-author-manuscript",
            "review_scope": "Governing linear equations, energy adjoints and AppendixB quadrilateral standard-C symbols/eq19–21 inspected. Use standard square C-grid only, not the paper triangular mimetic schemes. No global Williamson test or original code run.",
            "title": "Elementary dispersion analysis of some mimetic discretizations on triangular C-grids",
            "url": "https://epic.awi.de/id/eprint/42760/1/c-grid_jcp_v5-1.pdf"
          }
        ],
        "status": "local-example",
        "supplemental_examples": [
          "cgrid-rotating-wave"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000021"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/53",
        "record_sha256": "ba091598e60fc6351bdf6f3c12d326fdb294513887aa43bef4ddda66044d5a39",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Linear rotating shallow-water equations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-linear-rotating-shallow-water"
    },
    "coverage": "Resource metadata for equation linear-rotating-shallow-water. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_linear_rotating_shallow_water.md",
        "id": {
          "type": "local",
          "value": "nma-equation-linear-rotating-shallow-water-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.",
        "keywords": [
          "equation",
          "linear-rotating-shallow-water",
          "線形回転浅水方程式",
          "Linear rotating shallow-water equations",
          "nma-equation-linear-rotating-shallow-water"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Linear rotating shallow-water equations",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-equations.json"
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
  "id": "nma-equation-linear-rotating-shallow-water",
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
    "equation",
    "linear-rotating-shallow-water",
    "線形回転浅水方程式",
    "Linear rotating shallow-water equations",
    "nma-equation-linear-rotating-shallow-water"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Linear rotating shallow-water equations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-linear-rotating-shallow-water",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000021",
      "target_label": "Actual2D C-grid rotating shallow-water time advance",
      "type": "references"
    }
  ],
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

# Linear rotating shallow-water equations

Metadata record describing an atlas equation resource. Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.

## Identity and scope

- Card ID: nma-equation-linear-rotating-shallow-water
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/53
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

線形回転浅水方程式

平面f-planeの線形波を実際の2D staggered C-gridでRK4時間発展します。連続分散と離散記号の参照を分け、質量・エネルギー・慣性振動・離散定常釣合いを確認します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000021 — Actual2D C-grid rotating shallow-water time advance
