---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Distinguish acoustic/convective scales and pseudo-time mass-matrix preconditioning from numerical-dissipation preconditioning. A dedicated lightweight example compares a Miczek-type Roe dissipation matrix with ordinary Roe while retaining physical time. A scoped numerical-dissipation implementation. Steady acceleration, dual time stepping, shocks, general nonlinear stability/positivity, removal of the acoustic time-step restriction and uniform all-Mach accuracy remain outside validation.",
      "ja": "低Mach数での音響・対流尺度と、擬似時間の質量行列または数値散逸の前処理を区別します。専用の軽量例は、物理時間を保つMiczek系Roe散逸行列の実装と通常Roeを比較します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "low-mach-preconditioning",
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
      "en": "Low-Mach PDE preconditioning",
      "ja": "低Mach数のPDE前処理"
    },
    "original_metadata_description": {
      "en": "Distinguish acoustic/convective scales and pseudo-time mass-matrix preconditioning from numerical-dissipation preconditioning. A dedicated lightweight example compares a Miczek-type Roe dissipation matrix with ordinary Roe while retaining physical time.",
      "ja": "低Mach数での音響・対流尺度と、擬似時間の質量行列または数値散逸の前処理を区別します。専用の軽量例は、物理時間を保つMiczek系Roe散逸行列の実装と通常Roeを比較します。"
    },
    "records": [
      {
        "aliases": [
          "low Mach preconditioning",
          "低マッハ数前処理",
          "低Mach数前処理",
          "PDE preconditioning"
        ],
        "assumptions": [
          "Smooth fixed isentropic-vortex data for the unforced 2D ideal-gas Euler equations; gamma=1.4.",
          "Matrix preconditioning is applied to numerical dissipation, retaining the physical-time mass matrix.",
          "Only the stated fixed Mach numbers, grids, acoustic CFL and short time interval are validated."
        ],
        "boundary_conditions": "Periodic finite box. The whole-plane Gaussian analytic vortex has tiny nonzero minimum-image seam tails, which are explicitly qualified.",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [],
        "depth_previous_status": "reading-only",
        "depth_release": {
          "case_ids": [
            "low-mach-vortex"
          ],
          "edition": "2026-11-23",
          "group": "low-mach"
        },
        "depth_scope": {
          "en": "A fixed smooth 2D Euler isentropic vortex at background Mach numbers .1 and .01 compares ordinary Roe and Miczek-type dissipation-matrix preconditioning D=P⁻¹|PA|, with unlimited central primitive-variable MUSCL reconstruction for both. SSPRK(3,3) retains physical time and the acoustic CFL. Velocity error, dynamically normalized pressure error, periodic conservation and sampled Fourier diagnostics are evaluated separately. Pseudo-time or dual-time steady acceleration, slope limiting and TVD guarantees remain outside this example.",
          "ja": "背景Mach数.1/.01の滑らかな2D Euler等エントロピー渦で、両流束に無制限の中心primitive MUSCL再構築を用い、通常RoeとMiczek系の数値散逸行列前処理D=P⁻¹|PA|を比較します。SSPRK(3,3)で元の物理時間項と音響CFLを保ち、速度誤差・動圧規格化した圧力誤差・周期保存収支・標本Fourier診断を分けて評価します。擬似時間・二重時間積分の定常加速や、勾配制限・TVDの保証は扱いません。"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "low-mach-preconditioning",
        "limitations": {
          "en": "A scoped numerical-dissipation implementation. Steady acceleration, dual time stepping, shocks, general nonlinear stability/positivity, removal of the acoustic time-step restriction and uniform all-Mach accuracy remain outside validation.",
          "ja": "数値散逸側の限定実装です。定常反復の加速、二重時間積分、衝撃波、一般の非線形安定性・正値性、音響刻み制約の除去、全Mach域で一様な精度を保証しません。"
        },
        "metadata_review": {
          "level": "dedicated fixed-input spatial-flux implementation and selected primary-source review; broader pseudo-time algorithms retain their stated limits",
          "on": "2026-11-23"
        },
        "name": {
          "en": "Low-Mach PDE preconditioning",
          "ja": "低Mach数のPDE前処理"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/low-mach-preconditioning/#weiss-smith-example",
          "ja": "/numerical-methods-atlas/ja/read/low-mach-preconditioning/#weiss-smith-example"
        },
        "references": [
          {
            "label": "Preconditioned methods for solving the incompressible and low speed compressible equations (1987)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(87)90084-2"
          },
          {
            "label": "Time dependent calculations using multigrid, with applications to unsteady flows past airfoils and wings (1991)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.2514/6.1991-1596"
          },
          {
            "label": "Approximate Riemann solvers, parameter vectors, and difference schemes (1981)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(81)90128-5"
          },
          {
            "label": "On Godunov-Type Methods for Gas Dynamics (1988)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1137/0725021"
          },
          {
            "label": "On Godunov-type methods near low densities (1991)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(91)90211-3"
          },
          {
            "label": "Very simple, carbuncle-free, boundary-layer-resolving, rotated-hybrid Riemann solvers (2008)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/j.jcp.2007.11.003"
          },
          {
            "label": "New numerical solver for flows at various Mach numbers (2015)",
            "scope": "Selected author-version equations and RK3 discussion were checked. This short isentropic-vortex application does not reproduce the paper’s Gresho or implicit-integration experiments.",
            "url": "https://doi.org/10.1051/0004-6361/201425059"
          },
          {
            "label": "A Numerical Scheme for the Compressible Low-Mach Number Regime of Ideal Fluid Dynamics (2017)",
            "scope": "Checked the modified dissipation, primitive matrix and restrictive forward-Euler stability result. The present SSPRK33 Fourier/stage checks are separate fixed-input evidence, not a general nonlinear or SSP guarantee.",
            "url": "https://doi.org/10.1007/s10915-017-0372-4"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Distinguish acoustic/convective scales and pseudo-time mass-matrix preconditioning from numerical-dissipation preconditioning. A dedicated lightweight example compares a Miczek-type Roe dissipation matrix with ordinary Roe while retaining physical time.",
          "ja": "低Mach数での音響・対流尺度と、擬似時間の質量行列または数値散逸の前処理を区別します。専用の軽量例は、物理時間を保つMiczek系Roe散逸行列の実装と通常Roeを比較します。"
        },
        "test_files": [],
        "units": "Nondimensional: far-field density1, background velocity(1,.5), beta3, box[-10,10]^2; pressure scales consistently with the chosen background Mach number."
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/62",
        "record_sha256": "9ddbd1696423b7deb99019477b60e9372480f8be787f3d3ced83765ce1298039",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/low-mach-preconditioning/#weiss-smith-example",
      "ja": "/numerical-methods-atlas/ja/read/low-mach-preconditioning/#weiss-smith-example"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Distinguish acoustic/convective scales and pseudo-time mass-matrix preconditioning from numerical-dissipation preconditioning. A dedicated lightweight example compares a Miczek-type Roe dissipation matrix with ordinary Roe while retaining physical time. A scoped numerical-dissipation implementation. Steady acceleration, dual time stepping, shocks, general nonlinear stability/positivity, removal of the acoustic time-step restriction and uniform all-Mach accuracy remain outside validation.",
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
      "title": "Low-Mach PDE preconditioning",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-low-mach-preconditioning"
    },
    "coverage": "Resource metadata for method low-mach-preconditioning. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_low_mach_preconditioning.md",
        "id": {
          "type": "local",
          "value": "nma-method-low-mach-preconditioning-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Distinguish acoustic/convective scales and pseudo-time mass-matrix preconditioning from numerical-dissipation preconditioning. A dedicated lightweight example compares a Miczek-type Roe dissipation matrix with ordinary Roe while retaining physical time. A scoped numerical-dissipation implementation. Steady acceleration, dual time stepping, shocks, general nonlinear stability/positivity, removal of the acoustic time-step restriction and uniform all-Mach accuracy remain outside validation.",
        "keywords": [
          "method",
          "low-mach-preconditioning",
          "低Mach数のPDE前処理",
          "Low-Mach PDE preconditioning",
          "low Mach preconditioning",
          "低マッハ数前処理",
          "低Mach数前処理",
          "PDE preconditioning",
          "nma-method-low-mach-preconditioning"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Low-Mach PDE preconditioning",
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
  "id": "nma-method-low-mach-preconditioning",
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
    "low-mach-preconditioning",
    "低Mach数のPDE前処理",
    "Low-Mach PDE preconditioning",
    "low Mach preconditioning",
    "低マッハ数前処理",
    "低Mach数前処理",
    "PDE preconditioning",
    "nma-method-low-mach-preconditioning"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Low-Mach PDE preconditioning",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-low-mach-preconditioning",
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

# Low-Mach PDE preconditioning

Metadata record describing an atlas method resource. Distinguish acoustic/convective scales and pseudo-time mass-matrix preconditioning from numerical-dissipation preconditioning. A dedicated lightweight example compares a Miczek-type Roe dissipation matrix with ordinary Roe while retaining physical time. A scoped numerical-dissipation implementation. Steady acceleration, dual time stepping, shocks, general nonlinear stability/positivity, removal of the acoustic time-step restriction and uniform all-Mach accuracy remain outside validation.

## Identity and scope

- Card ID: nma-method-low-mach-preconditioning
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/62
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

低Mach数のPDE前処理

低Mach数での音響・対流尺度と、擬似時間の質量行列または数値散逸の前処理を区別します。専用の軽量例は、物理時間を保つMiczek系Roe散逸行列の実装と通常Roeを比較します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
