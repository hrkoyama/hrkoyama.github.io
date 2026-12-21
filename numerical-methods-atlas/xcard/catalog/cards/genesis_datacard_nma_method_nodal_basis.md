---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Interpolate from nodal values with Lagrange cardinal functions. The example covers interval GLL/equispaced nodes, triangle P1/P2, quadrilateral Qₚ products, and exact versus GLL-quadrature-lumped mass. High-degree Vandermonde solves face conditioning limits and are not a replacement for stable barycentric tabulation or a general high-order element library. High-degree equispaced interpolation can exhibit Runge behavior. The rank-one exact/lumped GLL mass difference concerns the unweighted affine interval, not arbitrary triangles.",
      "ja": "節点でδᵢⱼとなるLagrange基底により、関数を節点値から補間する。公開実装は区間のGLL/等間隔節点、三角形P1/P2、四角形Qₚの積基底と、GLLの厳密質量・求積集中質量の差を扱う。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "nodal-basis",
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
      "en": "Lagrange nodal basis / GLL collocation",
      "ja": "Lagrange節点基底・GLL選点法"
    },
    "original_metadata_description": {
      "en": "Interpolate from nodal values with Lagrange cardinal functions. The example covers interval GLL/equispaced nodes, triangle P1/P2, quadrilateral Qₚ products, and exact versus GLL-quadrature-lumped mass.",
      "ja": "節点でδᵢⱼとなるLagrange基底により、関数を節点値から補間する。公開実装は区間のGLL/等間隔節点、三角形P1/P2、四角形Qₚの積基底と、GLLの厳密質量・求積集中質量の差を扱う。"
    },
    "records": [
      {
        "aliases": [
          "Lagrange基底",
          "Lagrange interpolation basis",
          "ラグランジュ基底",
          "節点基底",
          "GLL",
          "Gauss-Lobatto-Legendre"
        ],
        "assumptions": [
          "Interval nodes must be distinct finite real values at modest degree; cardinal polynomials are evaluated through a Legendre Vandermonde solve.",
          "For p≥1, GLL nodes are ±1 and roots of Pₚ′. A p+1-point GLL rule is exact through degree 2p−1, not generally for degree-2p mass products.",
          "Triangle functions are only P1/P2 on (0,0),(1,0),(0,1). Quadrilaterals use Qₚ tensor products with (p+1)² degrees of freedom."
        ],
        "assumptions_ja": [
          "区間節点は相異なる有限実数で、中程度の次数を想定する。区間のLagrange多項式はLegendre Vandermonde行列を解いて評価する。",
          "p≥1のGLL節点は両端±1とPₚ′の根。p+1点GLL求積は2p−1次まで厳密で、次数2pの質量積分は一般には厳密でない。",
          "三角形は (0,0),(1,0),(0,1) のP1またはP2のみ。四角形は区間基底のQₚ積で、自由度数は(p+1)²。"
        ],
        "boundary_conditions": "GLL includes endpoints but does not itself enforce Dirichlet values or interelement continuity. The consuming discretization supplies values, fluxes and coupling.",
        "boundary_conditions_ja": "GLLは端点を含むが、それだけでDirichlet値や要素間の連続性を課すわけではない。境界値・流束・接続は利用側が指定する。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "basis"
        ],
        "group": {
          "en": "Element bases & approximation",
          "id": "basis",
          "ja": "基底と近似"
        },
        "id": "nodal-basis",
        "limitations": {
          "en": "High-degree Vandermonde solves face conditioning limits and are not a replacement for stable barycentric tabulation or a general high-order element library. High-degree equispaced interpolation can exhibit Runge behavior. The rank-one exact/lumped GLL mass difference concerns the unweighted affine interval, not arbitrary triangles.",
          "ja": "高次数のVandermonde解法は条件数の制約を受け、安定なbarycentric表作成や汎用高次要素の代替ではない。等間隔節点の高次補間にはRunge現象がある。GLL集中質量と厳密質量のrank-1差は重み1・アフィン区間での結果で、三角形全般へ適用しない。"
        },
        "metadata_review": {
          "level": "method-specific sources and implementation inspected; no new numerical rerun",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Arbitrary-degree triangles, curved elements or large high-degree tabulation.",
              "Treating GLL diagonal quadrature mass as universally exact."
            ],
            "ja": [
              "任意次数の三角形・曲線要素や大規模高次数表作成を求める場合。",
              "GLLの対角質量を常に厳密だとみなす場合。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Checked node conditions, GLL degree and triangle/tensor-product scope.",
                "ja": "節点条件、GLL次数、三角形/積基底の範囲を確認した。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Distinguished endpoint nodes from physical boundary enforcement.",
                "ja": "端点節点の存在と物理境界の施行を区別した。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Scoped quadrature accuracy, conditioning and element families.",
                "ja": "求積精度・条件数・要素族を限定した。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified reference coordinates and affine-element scaling.",
                "ja": "参照座標とアフィン要素の尺度を明示した。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Polynomial interpolation/differentiation from nodal values and reference-element matrices.",
            "ja": "節点値からの多項式補間、微分と参照要素行列。"
          },
          "use_when": {
            "en": [
              "Studying nodal degrees of freedom, partition of unity and modal equivalence.",
              "Comparing quadrature-diagonalized GLL mass with exact mass."
            ],
            "ja": [
              "節点自由度、partition of unity、モード表現との同値性を調べるとき。",
              "GLLで対角化した求積質量と厳密質量の違いを比較するとき。"
            ]
          },
          "variant": {
            "en": "Interval Lagrange bases via a Legendre Vandermonde solve, GLL/equispaced nodes, explicit triangle P1/P2 and Qₚ products.",
            "ja": "Legendre Vandermondeで構成する区間Lagrange基底、GLL/等間隔節点、明示P1/P2三角形、Qₚ積基底。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "lobatto, lagrange, triangle_lagrange, tensor_basis, element_matrices",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/basis.py"
              },
              {
                "kind": "test",
                "label": "nodal transform/SBP, mass difference, triangle completeness and Q2 tests",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_basis.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "New high-degree stability or arbitrary-node conditioning measurements.",
                "Extensions to curved elements or general triangle mass formulas."
              ],
              "ja": [
                "高次数での安定性、任意節点の条件数の新しい測定。",
                "曲線要素や一般三角形質量公式への拡張。"
              ]
            },
            "summary": {
              "en": "Inspected basis.lagrange/lobatto/triangle_lagrange/tensor_basis and existing cardinality, derivative/SBP, exact-versus-lumped mass rank-one, triangle-completeness and Q2-degree-of-freedom tests; no rerun.",
              "ja": "basis.lagrange/lobatto/triangle_lagrange/tensor_basisと、δ補間、導関数・SBP、厳密/集中質量rank-1差、三角形完全性・Q2自由度の既存検査を読んだ。今回は再実行していない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Lagrange nodal basis / GLL collocation",
          "ja": "Lagrange節点基底・GLL選点法"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/basis-functions/#nodal-lagrange-functions-represent-the-same-space",
          "ja": "/numerical-methods-atlas/ja/read/basis-functions/#nodal-lagrange-functions-represent-the-same-space"
        },
        "references": [
          {
            "bibliography_id": "teukolsky2015",
            "kind": "primary-research",
            "label": "Teukolsky, S. A. (2015). Short note on the mass matrix for Gauss–Lobatto grid points.",
            "role": "formulation",
            "scope": "GLL nodal cardinal basis and the rank-one difference between exact and quadrature-lumped interval mass matrices; not a universal triangle mass formula.",
            "supports": {
              "en": "Supports GLL cardinal functions and exact versus quadrature-lumped interval mass; not a universal triangle formula.",
              "ja": "GLL節点のLagrange基底と、厳密質量行列・対角求積質量行列の差を参照する。三角形一般への公式とはしない。"
            },
            "url": "https://doi.org/10.1016/j.jcp.2014.12.012",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Author preprint: Section 2, equations (1)–(18), and Section 3.1, equations (19)–(23); journal DOI/year/pages checked against publisher metadata.",
              "url": "https://arxiv.org/html/1412.2276"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Interpolate from nodal values with Lagrange cardinal functions. The example covers interval GLL/equispaced nodes, triangle P1/P2, quadrilateral Qₚ products, and exact versus GLL-quadrature-lumped mass.",
          "ja": "節点でδᵢⱼとなるLagrange基底により、関数を節点値から補間する。公開実装は区間のGLL/等間隔節点、三角形P1/P2、四角形Qₚの積基底と、GLLの厳密質量・求積集中質量の差を扱う。"
        },
        "test_files": [
          "test_basis"
        ],
        "units": "Reference coordinates/basis values are dimensionless; nodal values carry the function's units. Affine interval matrices scale as M∝J and K∝1/J with J=L/2.",
        "units_ja": "参照座標と基底は無次元、節点値は表す関数の単位。アフィン区間行列はJ=L/2により M∝J、K∝1/J。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/84",
        "record_sha256": "9bb8fd8b2aea0be25dfac9b398877bce9fc08d42317d4367a04cf489fad1e77e",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/basis-functions/#nodal-lagrange-functions-represent-the-same-space",
      "ja": "/numerical-methods-atlas/ja/read/basis-functions/#nodal-lagrange-functions-represent-the-same-space"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Interpolate from nodal values with Lagrange cardinal functions. The example covers interval GLL/equispaced nodes, triangle P1/P2, quadrilateral Qₚ products, and exact versus GLL-quadrature-lumped mass. High-degree Vandermonde solves face conditioning limits and are not a replacement for stable barycentric tabulation or a general high-order element library. High-degree equispaced interpolation can exhibit Runge behavior. The rank-one exact/lumped GLL mass difference concerns the unweighted affine interval, not arbitrary triangles.",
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
      "title": "Lagrange nodal basis / GLL collocation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nodal-basis"
    },
    "coverage": "Resource metadata for method nodal-basis. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_nodal_basis.md",
        "id": {
          "type": "local",
          "value": "nma-method-nodal-basis-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Interpolate from nodal values with Lagrange cardinal functions. The example covers interval GLL/equispaced nodes, triangle P1/P2, quadrilateral Qₚ products, and exact versus GLL-quadrature-lumped mass. High-degree Vandermonde solves face conditioning limits and are not a replacement for stable barycentric tabulation or a general high-order element library. High-degree equispaced interpolation can exhibit Runge behavior. The rank-one exact/lumped GLL mass difference concerns the unweighted affine interval, not arbitrary triangles.",
        "keywords": [
          "method",
          "nodal-basis",
          "Lagrange節点基底・GLL選点法",
          "Lagrange nodal basis / GLL collocation",
          "Lagrange基底",
          "Lagrange interpolation basis",
          "ラグランジュ基底",
          "節点基底",
          "GLL",
          "Gauss-Lobatto-Legendre",
          "nma-method-nodal-basis"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Lagrange nodal basis / GLL collocation",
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
  "id": "nma-method-nodal-basis",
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
    "nodal-basis",
    "Lagrange節点基底・GLL選点法",
    "Lagrange nodal basis / GLL collocation",
    "Lagrange基底",
    "Lagrange interpolation basis",
    "ラグランジュ基底",
    "節点基底",
    "GLL",
    "Gauss-Lobatto-Legendre",
    "nma-method-nodal-basis"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Lagrange nodal basis / GLL collocation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nodal-basis",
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

# Lagrange nodal basis / GLL collocation

Metadata record describing an atlas method resource. Interpolate from nodal values with Lagrange cardinal functions. The example covers interval GLL/equispaced nodes, triangle P1/P2, quadrilateral Qₚ products, and exact versus GLL-quadrature-lumped mass. High-degree Vandermonde solves face conditioning limits and are not a replacement for stable barycentric tabulation or a general high-order element library. High-degree equispaced interpolation can exhibit Runge behavior. The rank-one exact/lumped GLL mass difference concerns the unweighted affine interval, not arbitrary triangles.

## Identity and scope

- Card ID: nma-method-nodal-basis
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/84
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Lagrange節点基底・GLL選点法

節点でδᵢⱼとなるLagrange基底により、関数を節点値から補間する。公開実装は区間のGLL/等間隔節点、三角形P1/P2、四角形Qₚの積基底と、GLLの厳密質量・求積集中質量の差を扱う。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
