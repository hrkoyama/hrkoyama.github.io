---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"L-corner singularity: harmonic field and separate smooth MMS\". L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion. Independent analytic fields/gradients and quadrature qualification; no external FEM software executed. Do not impose smooth-square L2 order on the corner singularity or identify the fixed graded map with general AMR/universal optimality. Model identifier: poisson-laplace. Reference formula: u=r^(2/3)*sin(2*theta/3); -Delta(u)=0; theta in[0,3*pi/2]; separate square MMS u=sin(pi*x)*sin(pi*y). Published parameters: {\"angle_range\": [0, 4.71238898038469], \"grading_map\": \"x -> x*max(abs(x),abs(y))\", \"grids\": [8, 16, 32], \"removed_region\": \"quadrantIV\", \"separate_distortion_domain\": \"unit square\", \"singular_exponent\": 0.6666666666666666}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "lshape-fem",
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
      "en": "L-corner singularity: harmonic field and separate smooth MMS",
      "ja": "L字角の特異解：調和場と別の滑らかな製造解"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lshape-fem. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion.",
          "ja": "第4象限を除いた[-1,1]²、theta∈[0,3pi/2]、u=r^(2/3)sin(2theta/3)、解析Dirichlet。N8/16/32、graded map x→x max(|x|,|y|)。正方形sin(pi x)sin(pi y)を同Nのregular/warpedで別検査。角の解析解と勾配を要素求積し、一様格子と事前graded格子を同じ自由度で比べます。別の単位正方形でsin(πx)sin(πy)をregular/warped格子へ置き、特異性と歪みを分けます。"
        },
        "bounds": [
          [
            -1,
            1
          ],
          [
            -1,
            1
          ]
        ],
        "citations": [
          {
            "note": "Author documentation: L-shaped harmonic r^(2/3)sin(2theta/3) field and non-quasiuniform refinement motivation inspected. No MATLAB code copied or run; our removed quadrant/angle convention is explicitly defined.",
            "role": "selected-primary-reference-context",
            "title": "Long Chen, Introduction to Adaptive Finite Element Methods",
            "url": "https://lyc102.github.io/ifem/afem/"
          },
          {
            "note": "Section24.4 weighted regularity and graded meshes inspected. Our fixed max-norm radial map is independently constructed; no general AMR implementation or universal optimality theorem claimed.",
            "role": "selected-primary-reference-context",
            "title": "Joachim Schöberl, Interactive FEM: graded meshes around vertex singularities",
            "url": "https://jschoeberl.github.io/iFEM/FEM/erroranalysis.html"
          }
        ],
        "components": [
          "u",
          "gradient u"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u=r^(2/3)*sin(2*theta/3); -Delta(u)=0; theta in[0,3*pi/2]; separate square MMS u=sin(pi*x)*sin(pi*y).",
        "id": "lshape-fem",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "poisson-laplace",
        "parameters": {
          "angle_range": [
            0,
            4.71238898038469
          ],
          "grading_map": "x -> x*max(abs(x),abs(y))",
          "grids": [
            8,
            16,
            32
          ],
          "removed_region": "quadrantIV",
          "separate_distortion_domain": "unit square",
          "singular_exponent": 0.6666666666666666
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#lshape-fem",
          "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#lshape-fem"
        },
        "reference_scope": "Independent analytic fields/gradients and quadrature qualification; no external FEM software executed. Do not impose smooth-square L2 order on the corner singularity or identify the fixed graded map with general AMR/universal optimality.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=ja"
                },
                "id": "lshape-fem",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "p1-fem"
                ],
                "name": {
                  "en": "L-corner P1 FEM: grading and separate mesh distortion",
                  "ja": "L字領域P1特異解：graded格子と歪みの分離"
                },
                "scope": {
                  "en": "Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion.",
                  "ja": "再入隅の調和特異解を真の2D P1で解き、同じ未知数の一様/graded格子と、独立した滑らかな正方形の歪みを比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=ja"
            },
            "id": "lshape-fem",
            "image": {
              "caption": {
                "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
              },
              "height": 624,
              "sha256": "c83b1fe941f1df00a73cd99913be0a67a91890e10a4af808168c8fdcfde88ff5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem-preview.png",
              "width": 960
            },
            "name": {
              "en": "L-corner P1 FEM: grading and separate mesh distortion",
              "ja": "L字領域P1特異解：graded格子と歪みの分離"
            },
            "note": {
              "en": "No smooth-square L2 order is imposed on the singular field. Fixed a-priori grading is not an AMR engine. Conditioning is estimated; arbitrary distortion is not certified.",
              "ja": "特異解に正方形のL2二次を要求しません。固定の事前graded写像でありAMRソフトではありません。条件数は推定で、任意歪みへの保証はしません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://lyc102.github.io/ifem/afem/",
          "https://jschoeberl.github.io/iFEM/FEM/erroranalysis.html"
        ],
        "title": {
          "en": "L-corner singularity: harmonic field and separate smooth MMS",
          "ja": "L字角の特異解：調和場と別の滑らかな製造解"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lshape-fem/?lang=en#lshape-fem-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lshape-fem/?lang=ja#lshape-fem-ja-measurements"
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
        "pointer": "/cases/42",
        "record_sha256": "84e47ad6aae8cf79b8414cd94e9efe2b5611b5b905fb9c44d8ba14277d3a254d",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#lshape-fem",
      "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#lshape-fem"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"L-corner singularity: harmonic field and separate smooth MMS\". L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion. Independent analytic fields/gradients and quadrature qualification; no external FEM software executed. Do not impose smooth-square L2 order on the corner singularity or identify the fixed graded map with general AMR/universal optimality. Model identifier: poisson-laplace. Reference formula: u=r^(2/3)*sin(2*theta/3); -Delta(u)=0; theta in[0,3*pi/2]; separate square MMS u=sin(pi*x)*sin(pi*y). Published parameters: {\"angle_range\": [0, 4.71238898038469], \"grading_map\": \"x -> x*max(abs(x),abs(y))\", \"grids\": [8, 16, 32], \"removed_region\": \"quadrantIV\", \"separate_distortion_domain\": \"unit square\", \"singular_exponent\": 0.6666666666666666}.",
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
      "title": "L-corner singularity: harmonic field and separate smooth MMS",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lshape-fem"
    },
    "coverage": "Resource metadata for reference-solution lshape-fem. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lshape_fem.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lshape-fem-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"L-corner singularity: harmonic field and separate smooth MMS\". L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion. Independent analytic fields/gradients and quadrature qualification; no external FEM software executed. Do not impose smooth-square L2 order on the corner singularity or identify the fixed graded map with general AMR/universal optimality. Model identifier: poisson-laplace. Reference formula: u=r^(2/3)*sin(2*theta/3); -Delta(u)=0; theta in[0,3*pi/2]; separate square MMS u=sin(pi*x)*sin(pi*y). Published parameters: {\"angle_range\": [0, 4.71238898038469], \"grading_map\": \"x -> x*max(abs(x),abs(y))\", \"grids\": [8, 16, 32], \"removed_region\": \"quadrantIV\", \"separate_distortion_domain\": \"unit square\", \"singular_exponent\": 0.6666666666666666}.",
        "keywords": [
          "reference-solution",
          "lshape-fem",
          "L字角の特異解：調和場と別の滑らかな製造解",
          "L-corner singularity: harmonic field and separate smooth MMS",
          "nma-reference-solution-lshape-fem"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "L-corner singularity: harmonic field and separate smooth MMS",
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
  "id": "nma-reference-solution-lshape-fem",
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
    "lshape-fem",
    "L字角の特異解：調和場と別の滑らかな製造解",
    "L-corner singularity: harmonic field and separate smooth MMS",
    "nma-reference-solution-lshape-fem"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "L-corner singularity: harmonic field and separate smooth MMS",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lshape-fem",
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

# L-corner singularity: harmonic field and separate smooth MMS

NaN metadata entry for the reference solution "L-corner singularity: harmonic field and separate smooth MMS". L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion. Independent analytic fields/gradients and quadrature qualification; no external FEM software executed. Do not impose smooth-square L2 order on the corner singularity or identify the fixed graded map with general AMR/universal optimality. Model identifier: poisson-laplace. Reference formula: u=r^(2/3)*sin(2*theta/3); -Delta(u)=0; theta in[0,3*pi/2]; separate square MMS u=sin(pi*x)*sin(pi*y). Published parameters: {"angle_range": [0, 4.71238898038469], "grading_map": "x -> x*max(abs(x),abs(y))", "grids": [8, 16, 32], "removed_region": "quadrantIV", "separate_distortion_domain": "unit square", "singular_exponent": 0.6666666666666666}.

## Identity and scope

- Card ID: nma-reference-solution-lshape-fem
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/42
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

L字角の特異解：調和場と別の滑らかな製造解



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
