---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Trace backward characteristics and interpolate at departure points; this example uses exact rigid-rotation departures and bilinear interpolation only. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
      "ja": "逆向き特性から出発点を求めて補間する方法。ここでは厳密な剛体回転の出発点と双線形補間だけを用います。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "semi-lagrangian",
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
      "en": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
      "ja": "セミラグランジュ法：所与球面回転の限定例"
    },
    "original_metadata_description": {
      "en": "Trace backward characteristics and interpolate at departure points; this example uses exact rigid-rotation departures and bilinear interpolation only.",
      "ja": "逆向き特性から出発点を求めて補間する方法。ここでは厳密な剛体回転の出発点と双線形補間だけを用います。"
    },
    "records": [
      {
        "aliases": [
          "semi-Lagrangian",
          "セミラグランジュ法"
        ],
        "assumptions": [
          "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core."
        ],
        "assumptions_ja": [
          "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
        ],
        "boundary_conditions": "Periodic longitude; explicit pole reflection with a pi longitude shift.",
        "code_mapping_scope": "Executable source/test bindings belong to the scoped depth release, not the shared numart module inventory.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "williamson-sphere-transport"
          ],
          "edition": "2026-12-18",
          "group": "continuum-particle-controls"
        },
        "depth_scope": {
          "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
          "ja": "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "semi-lagrangian",
        "limitations": {
          "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
          "ja": "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
        },
        "metadata_review": {
          "level": "selected-author-formulas-and-fixed-source-scope",
          "on": "2026-11-25"
        },
        "name": {
          "en": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
          "ja": "セミラグランジュ法：所与球面回転の限定例"
        },
        "origin": "reviewed-scoped-extension",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/spatial-assembly-steps/#semi-lagrangian",
          "ja": "/numerical-methods-atlas/ja/read/spatial-assembly-steps/#semi-lagrangian"
        },
        "references": [
          {
            "label": "Nair, Cote and Staniforth (1999), Cascade interpolation for semi-Lagrangian advection over the sphere",
            "scope": "Selected author-hosted solid-body/bell formulas; this implementation is bilinear, not their cascade algorithm. Original W92 full text remains unread.",
            "url": "https://doi.org/10.1002/qj.1999.49712555617"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Trace backward characteristics and interpolate at departure points; this example uses exact rigid-rotation departures and bilinear interpolation only.",
          "ja": "逆向き特性から出発点を求めて補間する方法。ここでは厳密な剛体回転の出発点と双線形補間だけを用います。"
        },
        "test_files": [],
        "units": "Dimensionless unit sphere and period1."
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/168",
        "record_sha256": "0fa1aed780e1b382c0bea2dbde9ae4474038834909c297f4c6b641b96249e330",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/spatial-assembly-steps/#semi-lagrangian",
      "ja": "/numerical-methods-atlas/ja/read/spatial-assembly-steps/#semi-lagrangian"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Trace backward characteristics and interpolate at departure points; this example uses exact rigid-rotation departures and bilinear interpolation only. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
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
      "title": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-semi-lagrangian"
    },
    "coverage": "Resource metadata for method semi-lagrangian. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_semi_lagrangian.md",
        "id": {
          "type": "local",
          "value": "nma-method-semi-lagrangian-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Trace backward characteristics and interpolate at departure points; this example uses exact rigid-rotation departures and bilinear interpolation only. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
        "keywords": [
          "method",
          "semi-lagrangian",
          "セミラグランジュ法：所与球面回転の限定例",
          "Semi-Lagrangian transport: a limited prescribed sphere rotation",
          "semi-Lagrangian",
          "セミラグランジュ法",
          "nma-method-semi-lagrangian"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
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
  "id": "nma-method-semi-lagrangian",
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
    "semi-lagrangian",
    "セミラグランジュ法：所与球面回転の限定例",
    "Semi-Lagrangian transport: a limited prescribed sphere rotation",
    "semi-Lagrangian",
    "セミラグランジュ法",
    "nma-method-semi-lagrangian"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-semi-lagrangian",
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

# Semi-Lagrangian transport: a limited prescribed sphere rotation

Metadata record describing an atlas method resource. Trace backward characteristics and interpolate at departure points; this example uses exact rigid-rotation departures and bilinear interpolation only. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.

## Identity and scope

- Card ID: nma-method-semi-lagrangian
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/168
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

セミラグランジュ法：所与球面回転の限定例

逆向き特性から出発点を求めて補間する方法。ここでは厳密な剛体回転の出発点と双線形補間だけを用います。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
