---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Use the tensor form of the VEF closure. Retain the full three-dimensional angular measure in two-dimensional space and check off-diagonal pressure and flux. Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.",
      "ja": "VEFの多次元でのテンソル閉包を用います。2D空間でも3D角度測度を保ち、非対角成分を含む圧力と流束を確認します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "variable-eddington-tensor",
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
      "en": "Variable Eddington tensor (VET)",
      "ja": "可変Eddingtonテンソル（VET）"
    },
    "original_metadata_description": {
      "en": "Use the tensor form of the VEF closure. Retain the full three-dimensional angular measure in two-dimensional space and check off-diagonal pressure and flux.",
      "ja": "VEFの多次元でのテンソル閉包を用います。2D空間でも3D角度測度を保ち、非対角成分を含む圧力と流束を確認します。"
    },
    "records": [
      {
        "aliases": [
          "VET",
          "variable Eddington tensor",
          "可変エディントンテンソル",
          "transport-derived closure"
        ],
        "assumptions": [
          "Static steady grey unit-periodic square; dimensionless st=4, ss=3, sa=1 and c=1, using point samples. q=1+0.3 cos(2pi x)+0.2 sin(2pi(x+y)). Space is2D, but directions cover full S2 and Dzz is retained."
        ],
        "assumptions_ja": [
          "静止・定常・灰色の単位周期正方形。σt=4、σs=3、σa=1、c=1の無次元点値。q=1+0.3 cos(2πx)+0.2 sin(2π(x+y))。空間は2Dでも角度は全S²でDzzも保持します。"
        ],
        "boundary_conditions": "Periodic unit domain; point nodes i/N and shared normal faces (i+1/2)/N.",
        "code_mapping_scope": "Executable source and tests belong to the scoped depth release, not the shared numart module inventory.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "vet-fourier-source2d"
          ],
          "edition": "2026-11-26",
          "group": "variable-eddington-controls"
        },
        "depth_scope": {
          "en": "Use two nonparallel source modes to compute full-S2 angular moments and a3x3 tensor, then compare conservative moment equations including Dxy with a closed-form reference.",
          "ja": "非平行な2つの源モードから全S²角度分布と3×3テンソルを求め、Dxyを含む保存的モーメント式と閉形式参照を比較します。"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "variable-eddington-tensor",
        "limitations": {
          "en": "Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.",
          "ja": "局所M1との比較は閉包の点ごとの診断だけで、M1方程式は解きません。Athena・短い特性線法・影・交差ビーム・RHD・境界閉包の再現でもなく、固定格子でHO/LOの厳密一致や普遍的な収束率を主張しません。"
        },
        "metadata_review": {
          "level": "selected-primary-equations-and-fixed-analytic-response-controls",
          "on": "2026-11-26"
        },
        "name": {
          "en": "Variable Eddington tensor (VET)",
          "ja": "可変Eddingtonテンソル（VET）"
        },
        "origin": "reviewed-scoped-extension",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/variable-eddington/#model",
          "ja": "/numerical-methods-atlas/ja/read/variable-eddington/#model"
        },
        "references": [
          {
            "label": "A Godunov Method for Multidimensional Radiation Magnetohydrodynamics based on a variable Eddington tensor",
            "scope": "Section3.1 algorithmStep1; Section3.4 PDFp8, equations22–23 and discussion; Section6.5 shadow-test scope description read. Limits: Not a reproduction of Athena, mixed-frameRHD, gas coupling, shocks or the paper shadow/cloud-ablation test.",
            "url": "https://arxiv.org/pdf/1201.2223"
          },
          {
            "label": "A Radiation Transfer Solver for Athena using Short Characteristics",
            "scope": "Equations8–16 source/opacity/moment conventions, Section3.2 angular quadrature Eq17–19 and two-stream warning; Section3.3 Eq20 formal solution and Section3.5 boundary scope read. Limits: Proposed Fourier formal solver is not their short-characteristics/interpolation algorithm. No multifrequency, ALI, stellar atmosphere or timing reproduction claim.",
            "url": "https://arxiv.org/pdf/1201.2222"
          },
          {
            "label": "High-Order Mixed Finite Element Variable Eddington Factor Methods",
            "scope": "Section2, PDFpp3–4: transport Eq1, moment equations Eq2, angular tensor and boundary factor Eq3, fixed-point steps. Introduction on independent spatial discretizations also read. Limits: No claim of full59page reading, high-order mixedFEM reproduction, curved-mesh, multigrid or scalability validation.",
            "url": "https://arxiv.org/pdf/2301.04758"
          },
          {
            "label": "A Two-moment Radiation Hydrodynamics Module in Athena Using a Time-explicit Godunov Method",
            "scope": "Section2.3 PDFp5, equations11–17: localM1 tensor, trace/covariance constraints and chi(reducedflux). Introduction distinction from formalVET also read. Limits: No Hyperion/RHD solver or reduced-light-speed/timing validation. InstitutionalPDF endpoint returned401; arXiv original-author copy was read.",
            "url": "https://arxiv.org/pdf/1306.0010"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Use the tensor form of the VEF closure. Retain the full three-dimensional angular measure in two-dimensional space and check off-diagonal pressure and flux.",
          "ja": "VEFの多次元でのテンソル閉包を用います。2D空間でも3D角度測度を保ち、非対角成分を含む圧力と流束を確認します。"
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
        "pointer": "/methods/170",
        "record_sha256": "0757e8cdf76e72010fb70c5a046b1272f10614f1f2f42398f416674ab33cec3c",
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
  "description": "Metadata record describing an atlas method resource. Use the tensor form of the VEF closure. Retain the full three-dimensional angular measure in two-dimensional space and check off-diagonal pressure and flux. Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.",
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
      "title": "Variable Eddington tensor (VET)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-variable-eddington-tensor"
    },
    "coverage": "Resource metadata for method variable-eddington-tensor. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_variable_eddington_tensor.md",
        "id": {
          "type": "local",
          "value": "nma-method-variable-eddington-tensor-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Use the tensor form of the VEF closure. Retain the full three-dimensional angular measure in two-dimensional space and check off-diagonal pressure and flux. Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.",
        "keywords": [
          "method",
          "variable-eddington-tensor",
          "可変Eddingtonテンソル（VET）",
          "Variable Eddington tensor (VET)",
          "VET",
          "variable Eddington tensor",
          "可変エディントンテンソル",
          "transport-derived closure",
          "nma-method-variable-eddington-tensor"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Variable Eddington tensor (VET)",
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
  "id": "nma-method-variable-eddington-tensor",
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
    "variable-eddington-tensor",
    "可変Eddingtonテンソル（VET）",
    "Variable Eddington tensor (VET)",
    "VET",
    "variable Eddington tensor",
    "可変エディントンテンソル",
    "transport-derived closure",
    "nma-method-variable-eddington-tensor"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Variable Eddington tensor (VET)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-variable-eddington-tensor",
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

# Variable Eddington tensor (VET)

Metadata record describing an atlas method resource. Use the tensor form of the VEF closure. Retain the full three-dimensional angular measure in two-dimensional space and check off-diagonal pressure and flux. Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.

## Identity and scope

- Card ID: nma-method-variable-eddington-tensor
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/170
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

可変Eddingtonテンソル（VET）

VEFの多次元でのテンソル閉包を用います。2D空間でも3D角度測度を保ち、非対角成分を含む圧力と流束を確認します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
