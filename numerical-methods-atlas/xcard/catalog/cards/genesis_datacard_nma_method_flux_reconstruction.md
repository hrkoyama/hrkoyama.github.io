---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A high-order framework correcting element-local fluxes at interfaces. A small1D periodic-advection example checks Radau/DG agreement, conservation and convergence; PyFR is a related implementation. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. DG correspondence is for these Radau/Gauss choices, a constant linear flux and affine elements. No all-FR/all-DG equivalence, nonlinear flux, shock, limiter or multidimensional FR claim. Distinguish coupled h/dt refinement from the exponential spatial result; the exponential is not an independent spatial PDE solver. PyFR itself is not run.",
      "ja": "要素内の流束に界面補正を加える高次離散化の枠組み。1D周期移流のRadau補正と既存DGの一致・保存・収束を軽量例で確かめ、PyFRを関連実装として紹介。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "flux-reconstruction",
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
      "en": "Flux reconstruction (FR)",
      "ja": "Flux Reconstruction法（FR法）"
    },
    "original_metadata_description": {
      "en": "A high-order framework correcting element-local fluxes at interfaces. A small1D periodic-advection example checks Radau/DG agreement, conservation and convergence; PyFR is a related implementation.",
      "ja": "要素内の流束に界面補正を加える高次離散化の枠組み。1D周期移流のRadau補正と既存DGの一致・保存・収束を軽量例で確かめ、PyFRを関連実装として紹介。"
    },
    "records": [
      {
        "aliases": [
          "FR",
          "FR法",
          "Flux Reconstruction",
          "flux reconstruction method",
          "流束再構成法",
          "CPR",
          "correction procedure via reconstruction"
        ],
        "assumptions": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
        "assumptions_ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。",
        "boundary_conditions": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
        "boundary_conditions_ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。",
        "code_mapping_scope": "Dedicated sem-fr supplement; case-specific algorithms plus a shared experiment driver and test file. External PyFR/Nek implementations are documentation links, not executed software.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "fr-periodic-advection"
          ],
          "edition": "2026-11-23",
          "group": "sem-fr"
        },
        "depth_scope": {
          "en": "Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
          "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "flux-reconstruction",
        "limitations": {
          "en": "DG correspondence is for these Radau/Gauss choices, a constant linear flux and affine elements. No all-FR/all-DG equivalence, nonlinear flux, shock, limiter or multidimensional FR claim. Distinguish coupled h/dt refinement from the exponential spatial result; the exponential is not an independent spatial PDE solver. PyFR itself is not run.",
          "ja": "このRadau/Gauss・線形一定流束・アフィン要素の設定がDGに対応します。全FRと全DGの同値性、非線形流束・衝撃波・制限器・多次元FRは保証しません。hとΔtの同時細分化と行列指数による空間誤差を分け、行列指数を独立した空間PDEソルバーとは呼びません。PyFR本体は未実行。"
        },
        "metadata_review": {
          "level": "Method-specific derivation and scoped dedicated fixed inputs; 25 tests and full independent ZIP rerun. Related external implementations reviewed from official documentation only.",
          "on": "2026-11-23"
        },
        "name": {
          "en": "Flux reconstruction (FR)",
          "ja": "Flux Reconstruction法（FR法）"
        },
        "origin": "dedicated-sem-fr-addition",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/flux-reconstruction/#corrected-flux",
          "ja": "/numerical-methods-atlas/ja/read/flux-reconstruction/#corrected-flux"
        },
        "references": [
          {
            "bibliography_id": "huynh2007-fr",
            "kind": "primary-research",
            "label": "H. T. Huynh (2007). A Flux Reconstruction Approach to High-Order Schemes Including Discontinuous Galerkin Methods",
            "role": "original-or-adopted-formulation",
            "scope": "Original 2007 title/author/AIAA number checked in the author's 2014 NASA report, printed p.27. The original AIAA text was not retrieved; correction formulas use the separately cited 2014 report.",
            "supports": {
              "en": "Original 2007 title/author/AIAA number checked in the author's 2014 NASA report, printed p.27. The original AIAA text was not retrieved; correction formulas use the separately cited 2014 report.",
              "ja": "著者の2014年NASA報告の参考文献（本文27頁）で2007年原報の題名・著者・会議番号を確認。AIAA原文は未取得。補正式は別記の2014年本文を参照。"
            },
            "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "metadata",
              "locator": "Original 2007 title/author/AIAA number checked in the author's 2014 NASA report, printed p.27. The original AIAA text was not retrieved; correction formulas use the separately cited 2014 report.",
              "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf"
            }
          },
          {
            "bibliography_id": "huynh2014-fr",
            "kind": "primary-research",
            "label": "H. T. Huynh (2014). On Formulations of Discontinuous Galerkin and Related Methods for Conservation Laws",
            "role": "original-or-adopted-formulation",
            "scope": "Selected original NASA passages: abstract, differential form/interface correction, printed pp.19–21 equations(6.2)–(6.13) for Radau/DG, and p.27 bibliography. No full-report audit or nonlinear experiment reproduction.",
            "supports": {
              "en": "Selected original NASA passages: abstract, differential form/interface correction, printed pp.19–21 equations(6.2)–(6.13) for Radau/DG, and p.27 bibliography. No full-report audit or nonlinear experiment reproduction.",
              "ja": "NASA原文の抄録、微分形と界面補正、本文19–21頁の式(6.2)–(6.13)のRadau補正とDG対応、27頁の書誌を確認。全報告の監査や非線形実験の再現ではない。"
            },
            "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "full-text",
              "locator": "Selected original NASA passages: abstract, differential form/interface correction, printed pp.19–21 equations(6.2)–(6.13) for Radau/DG, and p.27 bibliography. No full-report audit or nonlinear experiment reproduction.",
              "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf"
            }
          },
          {
            "bibliography_id": "pyfr-implementation",
            "kind": "official-documentation",
            "label": "PyFR development team (2026). PyFR: Flux Reconstruction and supported implementation platforms (accessed 2026-11-23)",
            "role": "official-implementation-context",
            "scope": "Official overview: FR spatial discretization, unstructured meshes and CPU/GPU platforms. PyFR is not installed, invoked or validated by this small Python example.",
            "supports": {
              "en": "Official overview: FR spatial discretization, unstructured meshes and CPU/GPU platforms. PyFR is not installed, invoked or validated by this small Python example.",
              "ja": "公式サイトのFRによる空間離散化・非構造格子・CPU/GPUの紹介を確認。今回の軽量Python例でPyFRを導入・実行・検証したとはしない。"
            },
            "url": "https://www.pyfr.org/",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "full-text",
              "locator": "Official overview: FR spatial discretization, unstructured meshes and CPU/GPU platforms. PyFR is not installed, invoked or validated by this small Python example.",
              "url": "https://www.pyfr.org/"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A high-order framework correcting element-local fluxes at interfaces. A small1D periodic-advection example checks Radau/DG agreement, conservation and convergence; PyFR is a related implementation.",
          "ja": "要素内の流束に界面補正を加える高次離散化の枠組み。1D周期移流のRadau補正と既存DGの一致・保存・収束を軽量例で確かめ、PyFRを関連実装として紹介。"
        },
        "test_files": [],
        "units": "Dimensionless educational example.",
        "units_ja": "無次元の教育用例。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/150",
        "record_sha256": "b83ef33047b7ecffb48969169f4c0acd17dfef6621b2956913b372e08353c091",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/flux-reconstruction/#corrected-flux",
      "ja": "/numerical-methods-atlas/ja/read/flux-reconstruction/#corrected-flux"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A high-order framework correcting element-local fluxes at interfaces. A small1D periodic-advection example checks Radau/DG agreement, conservation and convergence; PyFR is a related implementation. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. DG correspondence is for these Radau/Gauss choices, a constant linear flux and affine elements. No all-FR/all-DG equivalence, nonlinear flux, shock, limiter or multidimensional FR claim. Distinguish coupled h/dt refinement from the exponential spatial result; the exponential is not an independent spatial PDE solver. PyFR itself is not run.",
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
      "title": "Flux reconstruction (FR)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-flux-reconstruction"
    },
    "coverage": "Resource metadata for method flux-reconstruction. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_flux_reconstruction.md",
        "id": {
          "type": "local",
          "value": "nma-method-flux-reconstruction-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A high-order framework correcting element-local fluxes at interfaces. A small1D periodic-advection example checks Radau/DG agreement, conservation and convergence; PyFR is a related implementation. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. DG correspondence is for these Radau/Gauss choices, a constant linear flux and affine elements. No all-FR/all-DG equivalence, nonlinear flux, shock, limiter or multidimensional FR claim. Distinguish coupled h/dt refinement from the exponential spatial result; the exponential is not an independent spatial PDE solver. PyFR itself is not run.",
        "keywords": [
          "method",
          "flux-reconstruction",
          "Flux Reconstruction法（FR法）",
          "Flux reconstruction (FR)",
          "FR",
          "FR法",
          "Flux Reconstruction",
          "flux reconstruction method",
          "流束再構成法",
          "CPR",
          "correction procedure via reconstruction",
          "nma-method-flux-reconstruction"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Flux reconstruction (FR)",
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
  "id": "nma-method-flux-reconstruction",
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
    "flux-reconstruction",
    "Flux Reconstruction法（FR法）",
    "Flux reconstruction (FR)",
    "FR",
    "FR法",
    "Flux Reconstruction",
    "flux reconstruction method",
    "流束再構成法",
    "CPR",
    "correction procedure via reconstruction",
    "nma-method-flux-reconstruction"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Flux reconstruction (FR)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-flux-reconstruction",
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

# Flux reconstruction (FR)

Metadata record describing an atlas method resource. A high-order framework correcting element-local fluxes at interfaces. A small1D periodic-advection example checks Radau/DG agreement, conservation and convergence; PyFR is a related implementation. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. DG correspondence is for these Radau/Gauss choices, a constant linear flux and affine elements. No all-FR/all-DG equivalence, nonlinear flux, shock, limiter or multidimensional FR claim. Distinguish coupled h/dt refinement from the exponential spatial result; the exponential is not an independent spatial PDE solver. PyFR itself is not run.

## Identity and scope

- Card ID: nma-method-flux-reconstruction
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/150
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Flux Reconstruction法（FR法）

要素内の流束に界面補正を加える高次離散化の枠組み。1D周期移流のRadau補正と既存DGの一致・保存・収束を軽量例で確かめ、PyFRを関連実装として紹介。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
