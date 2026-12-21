---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Williamson-type spherical rotation: tilted axes and pole crossing\". Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Reference type: analytic. Model identifier: sphere-scalar-advection. Reference formula: q_t+\\mathbf v\\cdot\\nabla_{\\mathbb S^2}q=0,\\quad q(\\mathbf r,t)=q_0(R_{\\mathbf n}(-2\\pi t/T)\\mathbf r); \\mathbf n=(-\\sin\\alpha,0,\\cos\\alpha),\\quad q_0(r)=\\tfrac12[1+\\cos(\\pi r/R)]\\ (r<R),\\quad q_0=0\\ (r\\ge R). Published parameters: {\"case_id\": \"williamson-sphere-transport\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/1\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "williamson-sphere-transport",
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
      "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
      "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution williamson-sphere-transport. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
          "ja": "単位球上の規定スカラー剛体回転に限定します。W92原著の式は未読で、Nair著者資料の選択式から規約を照合。両格子で整合しない位相の11回再配置を用います。双線形補間は非保存なので質量変動を報告し、時間収束や非線形の全球浅水コアは主張しません。"
        },
        "bounds": [
          [
            0.0,
            6.283185307179586
          ],
          [
            -1.5707963267948966,
            1.5707963267948966
          ]
        ],
        "citations": [
          {
            "full_text_read_by_integration_author": false,
            "note": "DOE/ORNL1991 author-report bibliography/abstract and suite identity. FullPDF/page fetch timed out; do not mark original equation read. Primary author implementation/formula confirmation still required before claiming exactstandard W92 parameterreproduction.",
            "read_scope": "DOE/ORNL1991 author-report bibliography/abstract and suite identity. FullPDF/page fetch timed out; do not mark original equation read.",
            "review_level": "author-report-bibliography-and-abstract-original-formulas-unread",
            "role": "original-problem-suite",
            "title": "A standard test set for numerical approximations to the shallow water equations in spherical geometry",
            "url": "https://digital.library.unt.edu/ark:/67531/metadc1069483/"
          },
          {
            "full_text_read_by_integration_author": false,
            "note": "Author-hosted selected section3 gives velocity/bell formulas and explicitly distinguishes radius7pi/64 from W92 radius1/3. Selected solidbody-rotation definitions only. Our bilinear tensor interpolation is not their cascade algorithm; our radius1/3 uses the W92-associated variant, not their7pi/64 radius. Original W92 full text remains unread.",
            "read_scope": "Author-hosted selected section3 gives velocity/bell formulas and explicitly distinguishes radius7pi/64 from W92 radius1/3.",
            "review_level": "selected-author-hosted-formulas-and-publisher-bibliography",
            "role": "author-formula-crosscheck",
            "title": "Cascade interpolation for semi-Lagrangian advection over the sphere",
            "url": "https://www.image.ucar.edu/staff/rnair/qj99_sph.pdf"
          }
        ],
        "components": [
          "q"
        ],
        "dimension": 2,
        "field_type": "scalar",
        "formula": "q_t+\\mathbf v\\cdot\\nabla_{\\mathbb S^2}q=0,\\quad q(\\mathbf r,t)=q_0(R_{\\mathbf n}(-2\\pi t/T)\\mathbf r); \\mathbf n=(-\\sin\\alpha,0,\\cos\\alpha),\\quad q_0(r)=\\tfrac12[1+\\cos(\\pi r/R)]\\ (r<R),\\quad q_0=0\\ (r\\ge R)",
        "id": "williamson-sphere-transport",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "sphere-scalar-advection",
        "parameters": {
          "case_id": "williamson-sphere-transport",
          "input_binding": {
            "json_pointer": "/groups/continuum-moving/cases/1",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#williamson-sphere-transport",
          "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#williamson-sphere-transport"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_execution_scope": {
            "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
            "ja": "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
          },
          "input_binding": {
            "json_pointer": "/groups/continuum-moving/cases/1",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          },
          "model_relation": "Continuous reference distinguished from the finite discretization.",
          "sampling": "Exact scalar point values at latitude-longitude cell centers, with exact spherical-band area weights for quadrature. Two tilts0,pi/2; fixed11remaps at both64x32/128x64. Not finite-volume conservative means."
        },
        "reference_scope": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja"
                },
                "id": "williamson-sphere-transport",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "semi-lagrangian"
                ],
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "scope": {
                  "en": "Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal.",
                  "ja": "所与の固体回転速度で球面上のcosine bellを輸送し、傾いた軸・極通過・1周後の誤差を調べる限定例。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=ja"
            },
            "id": "williamson-sphere-transport",
            "image": {
              "caption": {
                "en": "Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                "ja": "所与の固体回転速度で球面上のcosine bellを輸送し、傾いた軸・極通過・1周後の誤差を調べる限定例。 単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
              },
              "height": 600,
              "sha256": "be017ade9a054d91fc83cc743cedae9a5bbeee367c60892f0b731e5c17f36ca1",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/williamson-sphere-transport.png",
              "width": 1650
            },
            "name": {
              "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
              "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
            },
            "note": {
              "en": "Bind the fixed-input formula, reference, figure and executable code. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
              "ja": "固定入力の式・参照・図と実行コードを対応付けます。 単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://digital.library.unt.edu/ark:/67531/metadc1069483/",
          "https://www.image.ucar.edu/staff/rnair/qj99_sph.pdf"
        ],
        "title": {
          "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
          "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en#williamson-sphere-transport-en-measurements",
          "ja": "/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja#williamson-sphere-transport-ja-measurements"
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
        "pointer": "/cases/134",
        "record_sha256": "4b0fc092f64ff7ca9f744dc6a70cc2b2191f65512bc7af2ac138d2302e45accb",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#williamson-sphere-transport",
      "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#williamson-sphere-transport"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Williamson-type spherical rotation: tilted axes and pole crossing\". Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Reference type: analytic. Model identifier: sphere-scalar-advection. Reference formula: q_t+\\mathbf v\\cdot\\nabla_{\\mathbb S^2}q=0,\\quad q(\\mathbf r,t)=q_0(R_{\\mathbf n}(-2\\pi t/T)\\mathbf r); \\mathbf n=(-\\sin\\alpha,0,\\cos\\alpha),\\quad q_0(r)=\\tfrac12[1+\\cos(\\pi r/R)]\\ (r<R),\\quad q_0=0\\ (r\\ge R). Published parameters: {\"case_id\": \"williamson-sphere-transport\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/1\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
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
      "title": "Williamson-type spherical rotation: tilted axes and pole crossing",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-williamson-sphere-transport"
    },
    "coverage": "Resource metadata for reference-solution williamson-sphere-transport. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_williamson_sphere_transport.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-williamson-sphere-transport-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Williamson-type spherical rotation: tilted axes and pole crossing\". Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Reference type: analytic. Model identifier: sphere-scalar-advection. Reference formula: q_t+\\mathbf v\\cdot\\nabla_{\\mathbb S^2}q=0,\\quad q(\\mathbf r,t)=q_0(R_{\\mathbf n}(-2\\pi t/T)\\mathbf r); \\mathbf n=(-\\sin\\alpha,0,\\cos\\alpha),\\quad q_0(r)=\\tfrac12[1+\\cos(\\pi r/R)]\\ (r<R),\\quad q_0=0\\ (r\\ge R). Published parameters: {\"case_id\": \"williamson-sphere-transport\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/1\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "williamson-sphere-transport",
          "Williamson型の球面固体回転輸送：傾いた軸と極通過",
          "Williamson-type spherical rotation: tilted axes and pole crossing",
          "nma-reference-solution-williamson-sphere-transport"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Williamson-type spherical rotation: tilted axes and pole crossing",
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
  "id": "nma-reference-solution-williamson-sphere-transport",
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
    "williamson-sphere-transport",
    "Williamson型の球面固体回転輸送：傾いた軸と極通過",
    "Williamson-type spherical rotation: tilted axes and pole crossing",
    "nma-reference-solution-williamson-sphere-transport"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Williamson-type spherical rotation: tilted axes and pole crossing",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-williamson-sphere-transport",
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

# Williamson-type spherical rotation: tilted axes and pole crossing

NaN metadata entry for the reference solution "Williamson-type spherical rotation: tilted axes and pole crossing". Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Reference type: analytic. Model identifier: sphere-scalar-advection. Reference formula: q_t+\mathbf v\cdot\nabla_{\mathbb S^2}q=0,\quad q(\mathbf r,t)=q_0(R_{\mathbf n}(-2\pi t/T)\mathbf r); \mathbf n=(-\sin\alpha,0,\cos\alpha),\quad q_0(r)=\tfrac12[1+\cos(\pi r/R)]\ (r<R),\quad q_0=0\ (r\ge R). Published parameters: {"case_id": "williamson-sphere-transport", "input_binding": {"json_pointer": "/groups/continuum-moving/cases/1", "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-williamson-sphere-transport
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/134
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Williamson型の球面固体回転輸送：傾いた軸と極通過



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
