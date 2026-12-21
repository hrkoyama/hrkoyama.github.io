---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement. Constant-coefficient three-point differences on a uniform mesh. Inputs fix domain, boundaries, forcing, grids and solver. The SPD tridiagonal system suits unpivoted Thomas; this does not validate arbitrary tridiagonal matrices.",
      "ja": "既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000120",
      "kind": "case",
      "legacy_ids": [
        "poisson-1d-dirichlet"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000120/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "12e0aa6ef6a878533e2a03171d77686675c7ba96ea56ea30922694b77d3bf691"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/poisson-1d-dirichlet.json",
              "role": "input",
              "sha256": "07ae06758f60f77ac198fdad6d056cc0026b32005e76ad7d0f2cc3727be24f51"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000120/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "6f8a8e1ec2a807cae6900ae7f7d3c13cae6b217ba8a5e36f0fdc7879e71eb485"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000120/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000120/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "0f6c60e665a4a1c34571aa6e34b3590e3a1f997969f456652cc88d99e84de9a1"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/poisson-1d-dirichlet.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "fd9a6cbb4f5fc1d85e1da08c162da57dc7956799de571beb8cd7e45dedf2175f"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/poisson-1d-dirichlet/result.json",
              "role": "reference",
              "sha256": "89cd06021224fd9a4e118db5b0c0bd7a1902f49b97af9853fc57863fe86baf00"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/poisson-1d-dirichlet/result.json",
              "role": "saved-result",
              "sha256": "89cd06021224fd9a4e118db5b0c0bd7a1902f49b97af9853fc57863fe86baf00"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
            "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
          },
          "problem_refs": [
            "NMA-P-000112@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "poisson-1d-dirichlet",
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
      "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
      "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
    },
    "original_metadata_description": {
      "en": "Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
      "ja": "既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Constant-coefficient three-point differences on a uniform mesh. Inputs fix domain, boundaries, forcing, grids and solver. The SPD tridiagonal system suits unpivoted Thomas; this does not validate arbitrary tridiagonal matrices.",
          "ja": "定係数・一様格子の3点差分。入力で領域、境界、右辺、格子、解法を固定。ピボットなしThomasに適した正定値三重対角行列で、任意の三重対角行列を検証するものではない。"
        },
        "boundaries": {
          "en": "u(0)=u(1)=0; CSV includes both boundary nodes.",
          "ja": "u(0)=u(1)=0。CSVには境界2点も含める。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Continuous-solution maximum error at 63 interior nodes; the bound allows margin above the leading π²h²/12 error.",
              "ja": "63内部点の連続解最大誤差。2次差分の主要誤差π²h²/12に余裕を持つ上限。"
            },
            "id": "continuous-error",
            "pointer": "/metrics/finest_linf_error",
            "tolerance": 0.0003
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Maximum-error refinement order is at least 1.9 when spacing halves.",
              "ja": "格子幅を半減したときの最大誤差の次数が1.9以上。"
            },
            "id": "second-order-refinement",
            "pointer": "/metrics/minimum_observed_order",
            "tolerance": 1.9
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Discrete relative residual recomputed with a separate stencil; distinct from discretization error.",
              "ja": "独立な差分式で再計算した離散相対残差。離散化誤差とは別の確認。"
            },
            "id": "discrete-residual",
            "pointer": "/metrics/maximum_true_relative_residual",
            "tolerance": 1e-10
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Zero Dirichlet values at both endpoints.",
              "ja": "両端の零Dirichlet条件。"
            },
            "id": "dirichlet-boundary",
            "pointer": "/metrics/boundary_maximum_absolute_value",
            "tolerance": 1e-14
          },
          {
            "comparison": "all_true",
            "description": {
              "en": "All numerical acceptance flags",
              "ja": "全数値条件の判定"
            },
            "id": "all-criteria",
            "pointer": "/checks"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "SHA-256 of the executed fixed input",
              "ja": "実行した固定入力のSHA-256"
            },
            "expected": "07ae06758f60f77ac198fdad6d056cc0026b32005e76ad7d0f2cc3727be24f51",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Acceptance conditions in the input passed",
              "ja": "入力に記載した条件の合格"
            },
            "expected": true,
            "id": "case-passed",
            "pointer": "/passed"
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [],
          "title": {
            "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
            "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#poisson-1d-dirichlet-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/poisson-1d-dirichlet.json --output output-poisson-1d-dirichlet",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/poisson-1d-dirichlet.json",
            "--output",
            "{output}"
          ],
          "tests": "python -m pytest -q tests/test_recipes.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "tests/test_recipes.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt",
          "plotting": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt"
        },
        "execution_group": "poisson-1d-dirichlet",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject different forcing/domain, nonzero boundaries and invalid meshes. This smooth finite-difference case does not validate Robin/Neumann data, variable coefficients or general pivot safety.",
          "ja": "非零境界、別の右辺、異なる領域や不正格子を拒否。有限差分の滑らかな単一解の検査で、Robin/Neumann、可変係数、ピボットの一般的安全性を保証しない。"
        },
        "id": "poisson-1d-dirichlet",
        "inputs": {
          "path": "recipes/poisson-1d-dirichlet.json",
          "sha256": "07ae06758f60f77ac198fdad6d056cc0026b32005e76ad7d0f2cc3727be24f51",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/poisson-1d-dirichlet.json"
        },
        "method_ids": [
          "thomas"
        ],
        "name": {
          "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
          "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/poisson-1d-dirichlet/result.json",
            "sha256": "89cd06021224fd9a4e118db5b0c0bd7a1902f49b97af9853fc57863fe86baf00",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/poisson-1d-dirichlet/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/poisson-1d-dirichlet/solution.csv",
            "sha256": "4d09e05092c6536f5511cfc410f0c4610837ca6e71651767e739ae4538d358bd",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/poisson-1d-dirichlet/solution.csv"
          }
        ],
        "problem_id": "poisson-1d-dirichlet",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/elliptic/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/"
        },
        "reference_notes": {
          "en": "CSV aligns finest-grid x, numerical/analytic values and error. JSON retains all three errors/residuals and adjacent-level orders. The Thomas original report remains unverified in the existing catalog, so no newly verified primary-source claim is added.",
          "ja": "CSVは最細格子でx・数値解・解析解・誤差を整列。全3格子の誤差と残差、隣接格子間の次数はresult.jsonに保存。Thomasの原報告は既存台帳でも直接確認未済のため、未検証の一次文献を新たに掲げない。"
        },
        "reference_type": "analytic-solution",
        "references": [
          {
            "description": {
              "en": "CSV aligns finest-grid x, numerical/analytic values and error. JSON retains all three errors/residuals and adjacent-level orders. The Thomas original report remains unverified in the existing catalog, so no newly verified primary-source claim is added.",
              "ja": "CSVは最細格子でx・数値解・解析解・誤差を整列。全3格子の誤差と残差、隣接格子間の次数はresult.jsonに保存。Thomasの原報告は既存台帳でも直接確認未済のため、未検証の一次文献を新たに掲げない。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/poisson-1d-dirichlet/result.json"
          },
          {
            "description": {
              "en": "Evaluate sin(πx) and its forcing independently; report continuous-solution error separately from a small discrete residual.",
              "ja": "独立にsin(πx)と右辺を評価する。小残差と連続解誤差は分けて報告する。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/elliptic/"
          }
        ],
        "release": {
          "archive_directory": "atlas-code-2026-11-22",
          "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
          "family": "numerical-methods-atlas",
          "manifest": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/source-manifest.json",
          "manifest_sha256": "386b12c0b88cfd27ac9921d7b00d34e72bee3c0ae43b11eb174b01528a6195f8",
          "sha256": "15c8c9c26cebc37b1e0c2923f91db456f8c9d157a48618f154f4b9bb39010fd7",
          "verification": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
          "ja": "既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。"
        },
        "shared_runner_cases": [
          "poisson-1d-dirichlet"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Dimensionless x∈[0,1] and u; dimensionally [f]=[u]/L². The relative discrete residual is an unweighted Euclidean norm ratio.",
          "ja": "無次元のx∈[0,1]とu。次元を戻すなら[f]=[u]/L²。離散相対残差は格子体積重みなしのEuclideanノルム比。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000112",
      "NMA-S-000012",
      "nma-method-thomas"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/6",
        "record_sha256": "3c3559235b914aeb84ec45c9b069104ad0e38c1998953ef422782fa73b085ebd",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/elliptic/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement. Constant-coefficient three-point differences on a uniform mesh. Inputs fix domain, boundaries, forcing, grids and solver. The SPD tridiagonal system suits unpivoted Thomas; this does not validate arbitrary tridiagonal matrices.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "1D Poisson: Dirichlet sine solution and second-order refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000120"
    },
    "coverage": "Resource metadata for case poisson-1d-dirichlet. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000120.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000120-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement. Constant-coefficient three-point differences on a uniform mesh. Inputs fix domain, boundaries, forcing, grids and solver. The SPD tridiagonal system suits unpivoted Thomas; this does not validate arbitrary tridiagonal matrices.",
        "keywords": [
          "case",
          "poisson-1d-dirichlet",
          "1次元Poisson：Dirichlet正弦解と2次収束",
          "1D Poisson: Dirichlet sine solution and second-order refinement",
          "thomas",
          "NMA-C-000120"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "1D Poisson: Dirichlet sine solution and second-order refinement",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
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
  "id": "NMA-C-000120",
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
    "case",
    "poisson-1d-dirichlet",
    "1次元Poisson：Dirichlet正弦解と2次収束",
    "1D Poisson: Dirichlet sine solution and second-order refinement",
    "thomas",
    "NMA-C-000120"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "1D Poisson: Dirichlet sine solution and second-order refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000120",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000112",
      "target_label": "1D Poisson / smooth Dirichlet manufactured solutions",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-thomas",
      "target_label": "Thomas tridiagonal elimination",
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

# 1D Poisson: Dirichlet sine solution and second-order refinement

Metadata record describing an atlas case resource. Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement. Constant-coefficient three-point differences on a uniform mesh. Inputs fix domain, boundaries, forcing, grids and solver. The SPD tridiagonal system suits unpivoted Thomas; this does not validate arbitrary tridiagonal matrices.

## Identity and scope

- Card ID: NMA-C-000120
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/6
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

1次元Poisson：Dirichlet正弦解と2次収束

既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000112 — 1D Poisson / smooth Dirichlet manufactured solutions
- NMA-S-000012 — Shared numerical-methods package
- nma-method-thomas — Thomas tridiagonal elimination
