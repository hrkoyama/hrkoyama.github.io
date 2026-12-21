---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Represent reference-interval functions in Legendre modes. The implementation tabulates P₀…Pₚ and derivatives, optionally normalizes them, and computes unweighted L2 projection and affine element matrices by Gauss quadrature. Educational tabulation for modest degrees, without high-degree stability/performance guarantees. Discontinuities limit single-polynomial approximation and quadrature. Do not confuse Chebyshev weights with the unit Legendre weight, or GLL quadrature's highest-mode mass with exact mass.",
      "ja": "参照区間 [−1,1] の関数をLegendre多項式のモードで表す。公開実装はP₀からPₚ、微分、任意の直交規格化、Gauss求積による重み1のL2射影とアフィン要素行列を扱う。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "legendre-basis",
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
      "en": "Legendre modal basis / orthonormal scaling",
      "ja": "Legendreモード基底・正規直交化"
    },
    "original_metadata_description": {
      "en": "Represent reference-interval functions in Legendre modes. The implementation tabulates P₀…Pₚ and derivatives, optionally normalizes them, and computes unweighted L2 projection and affine element matrices by Gauss quadrature.",
      "ja": "参照区間 [−1,1] の関数をLegendre多項式のモードで表す。公開実装はP₀からPₚ、微分、任意の直交規格化、Gauss求積による重み1のL2射影とアフィン要素行列を扱う。"
    },
    "records": [
      {
        "aliases": [
          "Legendre基底",
          "Legendre polynomials",
          "ルジャンドル基底",
          "ルジャンドル多項式"
        ],
        "assumptions": [
          "The reference interval is [−1,1] with weight one: ∫PⱼPₖdξ=2δⱼₖ/(2k+1); orthonormal=True multiplies by √((2k+1)/2).",
          "Degree is a nonnegative integer. project_legendre approximates projection integrals by Gauss quadrature, leaving quadrature error for general functions.",
          "Exact element-matrix quadrature means p+1 Gauss points for polynomial products with constant coefficients and an affine map."
        ],
        "assumptions_ja": [
          "参照区間 [−1,1]、重み1の内積を採用する。∫PⱼPₖdξ=2δⱼₖ/(2k+1)、orthonormal指定時は√((2k+1)/2)を掛ける。",
          "degreeは0以上の整数。project_legendreはGauss求積で射影積分を近似するため、一般関数に対して求積誤差も残る。",
          "element_matricesの厳密求積指定は定係数・アフィン写像下の多項式積を対象とし、p+1点Gaussを使う。"
        ],
        "boundary_conditions": "Basis evaluation/projection imposes no physical boundary condition. Endpoint values/fluxes and interelement coupling belong to the consuming discretization; the constant stiffness nullspace is not removed automatically.",
        "boundary_conditions_ja": "基底の評価・射影自体は物理境界を課さない。端点の値や流束、隣接要素の接続は利用する離散化側が指定する。剛性行列の定数モードの零空間も自動で除かない。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "basis"
        ],
        "group": {
          "en": "Element bases & approximation",
          "id": "basis",
          "ja": "基底と近似"
        },
        "id": "legendre-basis",
        "limitations": {
          "en": "Educational tabulation for modest degrees, without high-degree stability/performance guarantees. Discontinuities limit single-polynomial approximation and quadrature. Do not confuse Chebyshev weights with the unit Legendre weight, or GLL quadrature's highest-mode mass with exact mass.",
          "ja": "中程度の次数向けの教育用表作成で、高次数での安定性・最適化を保証しない。不連続関数では単一多項式の収束と求積が制約される。Chebyshev基底の重みをLegendreの重み1と混同せず、GLL求積による最高モードの質量を厳密質量と同一視しない。"
        },
        "metadata_review": {
          "level": "method-specific sources and implementation inspected; no new numerical rerun",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Expecting the same low-order quadrature to remain exact with curved maps or variable coefficients.",
              "Relying on unsplit Gauss quadrature across a jump for guaranteed high accuracy."
            ],
            "ja": [
              "曲線写像・可変係数でも同じ少数求積点で厳密積分できると期待する場合。",
              "不連続点をまたぐGauss求積だけで高精度を保証したい場合。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Checked normalization, weight, degree and Gauss quadrature.",
                "ja": "規格化、重み、次数、Gauss求積を確認した。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Basis evaluation does not impose physical boundaries.",
                "ja": "基底評価は物理境界の施行ではない。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Specified degree, discontinuity and quadrature limits.",
                "ja": "次数・不連続性・求積の制約を記述した。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified reference coordinates and affine-Jacobian scaling.",
                "ja": "参照区間とアフィンJacobianの尺度を明記した。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Polynomial representation, L2 projection and element integration on an interval.",
            "ja": "区間上の関数の多項式表現、L2射影、要素積分。"
          },
          "use_when": {
            "en": [
              "Examining modal coefficients versus nodal values and orthogonality.",
              "Projecting smooth interval functions or constructing constant-coefficient affine element matrices."
            ],
            "ja": [
              "モード係数と節点値の違いや直交性を確かめるとき。",
              "滑らかな区間関数の射影や定係数アフィン要素の行列を作るとき。"
            ]
          },
          "variant": {
            "en": "Unweighted Legendre modes with optional unit-L2 normalization, using NumPy Legendre evaluation and Gauss quadrature.",
            "ja": "重み1のLegendreモードと任意のL2直交規格化。NumPyのLegendre評価とGauss求積を使用。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "legendre, project_legendre, element_matrices",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/basis.py"
              },
              {
                "kind": "test",
                "label": "orthogonality/normalization, projection and affine-mapping tests",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_basis.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "New high-degree conditioning or rounding-error measurements.",
                "Error guarantees for arbitrary function projection or curved-element extensions."
              ],
              "ja": [
                "高次数での条件数や丸め誤差の新しい測定。",
                "一般関数の射影誤差の保証や曲線要素への拡張。"
              ]
            },
            "summary": {
              "en": "Inspected basis.legendre, project_legendre, element_matrices and existing normalization, orthogonality, projection, split-integration and affine-scaling tests; no rerun.",
              "ja": "basis.legendre、project_legendre、element_matricesと、規格化・直交性、射影、区分積分、写像尺度を扱う既存検査を読んだ。今回は再実行していない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Legendre modal basis / orthonormal scaling",
          "ja": "Legendreモード基底・正規直交化"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/basis-functions/#legendre-modes-and-orthonormal-modes",
          "ja": "/numerical-methods-atlas/ja/read/basis-functions/#legendre-modes-and-orthonormal-modes"
        },
        "references": [
          {
            "bibliography_id": "teukolsky2015",
            "kind": "primary-research",
            "label": "Teukolsky, S. A. (2015). Short note on the mass matrix for Gauss–Lobatto grid points.",
            "role": "formulation",
            "scope": "Legendre modal expansion, unweighted normalization and modal/nodal transforms; a modern formulation, not a historical-origin attribution.",
            "supports": {
              "en": "Supports unweighted Legendre normalization and modal/nodal transforms, without claiming historical origin.",
              "ja": "重み1のLegendre展開・規格化と節点値との変換を参照する。Legendre多項式の歴史的起源の主張には用いない。"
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
          "en": "Represent reference-interval functions in Legendre modes. The implementation tabulates P₀…Pₚ and derivatives, optionally normalizes them, and computes unweighted L2 projection and affine element matrices by Gauss quadrature.",
          "ja": "参照区間 [−1,1] の関数をLegendre多項式のモードで表す。公開実装はP₀からPₚ、微分、任意の直交規格化、Gauss求積による重み1のL2射影とアフィン要素行列を扱う。"
        },
        "test_files": [
          "test_basis"
        ],
        "units": "ξ and basis values are dimensionless. On an affine interval of length L, J=L/2 scales mass by J and gradient stiffness by 1/J. Expansion coefficients share the represented function's units.",
        "units_ja": "ξと基底は無次元。長さLのアフィン区間ではJ=L/2で、質量行列にJ、勾配の剛性行列に1/Jを掛ける。展開係数は表す関数と同じ単位。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/83",
        "record_sha256": "fbc6709e0454dc5ef46f1cd8c404c4416909a6101c45a4217db6265d2e6aaa2b",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/basis-functions/#legendre-modes-and-orthonormal-modes",
      "ja": "/numerical-methods-atlas/ja/read/basis-functions/#legendre-modes-and-orthonormal-modes"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Represent reference-interval functions in Legendre modes. The implementation tabulates P₀…Pₚ and derivatives, optionally normalizes them, and computes unweighted L2 projection and affine element matrices by Gauss quadrature. Educational tabulation for modest degrees, without high-degree stability/performance guarantees. Discontinuities limit single-polynomial approximation and quadrature. Do not confuse Chebyshev weights with the unit Legendre weight, or GLL quadrature's highest-mode mass with exact mass.",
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
      "title": "Legendre modal basis / orthonormal scaling",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-legendre-basis"
    },
    "coverage": "Resource metadata for method legendre-basis. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_legendre_basis.md",
        "id": {
          "type": "local",
          "value": "nma-method-legendre-basis-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Represent reference-interval functions in Legendre modes. The implementation tabulates P₀…Pₚ and derivatives, optionally normalizes them, and computes unweighted L2 projection and affine element matrices by Gauss quadrature. Educational tabulation for modest degrees, without high-degree stability/performance guarantees. Discontinuities limit single-polynomial approximation and quadrature. Do not confuse Chebyshev weights with the unit Legendre weight, or GLL quadrature's highest-mode mass with exact mass.",
        "keywords": [
          "method",
          "legendre-basis",
          "Legendreモード基底・正規直交化",
          "Legendre modal basis / orthonormal scaling",
          "Legendre基底",
          "Legendre polynomials",
          "ルジャンドル基底",
          "ルジャンドル多項式",
          "nma-method-legendre-basis"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Legendre modal basis / orthonormal scaling",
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
  "id": "nma-method-legendre-basis",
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
    "legendre-basis",
    "Legendreモード基底・正規直交化",
    "Legendre modal basis / orthonormal scaling",
    "Legendre基底",
    "Legendre polynomials",
    "ルジャンドル基底",
    "ルジャンドル多項式",
    "nma-method-legendre-basis"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Legendre modal basis / orthonormal scaling",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-legendre-basis",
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

# Legendre modal basis / orthonormal scaling

Metadata record describing an atlas method resource. Represent reference-interval functions in Legendre modes. The implementation tabulates P₀…Pₚ and derivatives, optionally normalizes them, and computes unweighted L2 projection and affine element matrices by Gauss quadrature. Educational tabulation for modest degrees, without high-degree stability/performance guarantees. Discontinuities limit single-polynomial approximation and quadrature. Do not confuse Chebyshev weights with the unit Legendre weight, or GLL quadrature's highest-mode mass with exact mass.

## Identity and scope

- Card ID: nma-method-legendre-basis
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/83
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Legendreモード基底・正規直交化

参照区間 [−1,1] の関数をLegendre多項式のモードで表す。公開実装はP₀からPₚ、微分、任意の直交規格化、Gauss求積による重み1のL2射影とアフィン要素行列を扱う。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
