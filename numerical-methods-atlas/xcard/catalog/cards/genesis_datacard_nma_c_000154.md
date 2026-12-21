---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Reference interval [−1,1] and unit-weight Legendre inner product; GLL has p+1 nodes. Agreement of higher-order rules supports reference accuracy but is not an exact-integration claim for arbitrary functions. The 201 output points are separate from error quadrature.",
      "ja": "exp(x)を次数2/4/6/8でL2射影し、同じ次数のGLL節点補間と比較する。実装の32点Gaussとは別の64/96点求積と独立Legendre再帰式で係数・直交性・誤差を確認する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000154",
      "kind": "case",
      "legacy_ids": [
        "smooth-function-projection"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000154/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "5582830ac64e28cfbb34bbe5557fe5da975ae25acd2ec7bcb6ec0e452cac4e52"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/smooth-function-projection.json",
              "role": "input",
              "sha256": "97e6d8f9819e62d2c16e99a7364e05526cbed382d0615f63d73596f512c2b7ea"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000154/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "e5e4bb4214d43ae4fcdd9df2c0001e5cf56472fab19fcc3161650871edd0a65f"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000154/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000154/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "f57cd56241f17f9c8cfc0f3df74ed0a7046ab032ce4b545b913656695326eb5d"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/smooth-function-projection.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "26c0f201503baef10f32987de1c8987151486bad5460eaf8fdbc768bfa1ada07"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/smooth-function-projection/result.json",
              "role": "reference",
              "sha256": "01bb01058f8560c7faed4f894a4dad0502063030f8d3dfcdfcfbdccd03b83b88"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/smooth-function-projection/result.json",
              "role": "saved-result",
              "sha256": "01bb01058f8560c7faed4f894a4dad0502063030f8d3dfcdfcfbdccd03b83b88"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Smooth function: Legendre projection and GLL interpolation",
            "ja": "滑らかな関数：Legendre射影とGLL補間"
          },
          "problem_refs": [
            "NMA-P-000144@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "smooth-function-projection",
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
      "en": "Smooth function: Legendre projection and GLL interpolation",
      "ja": "滑らかな関数：Legendre射影とGLL補間"
    },
    "original_metadata_description": {
      "en": "L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature.",
      "ja": "exp(x)を次数2/4/6/8でL2射影し、同じ次数のGLL節点補間と比較する。実装の32点Gaussとは別の64/96点求積と独立Legendre再帰式で係数・直交性・誤差を確認する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Reference interval [−1,1] and unit-weight Legendre inner product; GLL has p+1 nodes. Agreement of higher-order rules supports reference accuracy but is not an exact-integration claim for arbitrary functions. The 201 output points are separate from error quadrature.",
          "ja": "参照区間[−1,1]、重み1のLegendre内積。GLLはp+1節点。高次求積の一致を参照精度の補助検査とし、一般関数の厳密積分とは主張しない。出力201点は誤差積分用の求積点とは別。"
        },
        "boundaries": {
          "en": "An interpolation/projection problem without physical boundary conditions; GLL endpoint nodes do not enforce a PDE boundary.",
          "ja": "補間・射影の問題で物理境界条件はない。GLLの端点節点はPDE境界の施行を意味しない。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Value error of degree-eight L2 projection of exp(x), with a conservative bound for rapidly decaying smooth-function modes.",
              "ja": "exp(x)の8次L2射影の値誤差。高次モードの既知の急減に基づく保守的上限。"
            },
            "id": "projection-l2-error",
            "pointer": "/metrics/finest_projection_l2_error",
            "tolerance": 2e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Degree-eight GLL interpolation evaluated using separate higher-order quadrature.",
              "ja": "同じ8次GLL節点補間を別の高次求積で評価する。"
            },
            "id": "interpolation-l2-error",
            "pointer": "/metrics/finest_gll_interpolation_l2_error",
            "tolerance": 5e-08
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Projection error falls by at least a factor ten for each two-degree increase.",
              "ja": "次数を2ずつ上げたとき射影誤差が少なくとも10分の1になる。"
            },
            "id": "projection-degree-refinement",
            "pointer": "/metrics/minimum_projection_error_reduction",
            "tolerance": 10
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Interpolation error falls by at least a factor ten for each two-degree increase.",
              "ja": "次数を2ずつ上げたとき補間誤差が少なくとも10分の1になる。"
            },
            "id": "interpolation-degree-refinement",
            "pointer": "/metrics/minimum_interpolation_error_reduction",
            "tolerance": 10
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Agreement with coefficients from a separate Legendre recurrence and 96-point quadrature, not repeated projection quadrature.",
              "ja": "独立のLegendre再帰式と96点求積による係数との一致。射影と同じ求積を繰り返さない。"
            },
            "id": "independent-modal-coefficients",
            "pointer": "/metrics/maximum_independent_coefficient_difference",
            "tolerance": 1e-11
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Higher-order quadrature checks residual orthogonality against P0 through Pp.",
              "ja": "残差とP0からPpの内積を高次求積で評価し、L2射影の直交性を確認する。"
            },
            "id": "projection-orthogonality",
            "pointer": "/metrics/maximum_projection_orthogonality_defect",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "L2-error estimates agree between 64- and 96-point rules, detecting inadequate reference quadrature.",
              "ja": "64点と96点求積でL2誤差の評価が一致し、参照求積の不足を検知する。"
            },
            "id": "quadrature-reference-agreement",
            "pointer": "/metrics/maximum_reference_quadrature_disagreement",
            "tolerance": 1e-12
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
            "expected": "97e6d8f9819e62d2c16e99a7364e05526cbed382d0615f63d73596f512c2b7ea",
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
          "method_publications": [
            "https://doi.org/10.1016/j.jcp.2014.12.012"
          ],
          "title": {
            "en": "Smooth function: Legendre projection and GLL interpolation",
            "ja": "滑らかな関数：Legendre射影とGLL補間"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#smooth-function-projection-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/smooth-function-projection.json --output output-smooth-function-projection",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/smooth-function-projection.json",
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
        "execution_group": "smooth-function-projection",
        "expected_failures": [],
        "failure_scope": {
          "en": "Fix exp(x), GLL, degree refinement and reference quadrature; reject nonfinite/invalid degrees or inadequate reference rules. Not validation for discontinuities, high-degree stability, curved elements or a full PDE. The current reading is English only.",
          "ja": "exp(x)・GLL・次数増加・参照求積を固定し、非有限値や不適切な次数・参照求積数を拒否。不連続関数、高次数での安定性、曲線要素やPDE全体の検証ではない。解説本文は現在英語版。"
        },
        "id": "smooth-function-projection",
        "inputs": {
          "path": "recipes/smooth-function-projection.json",
          "sha256": "97e6d8f9819e62d2c16e99a7364e05526cbed382d0615f63d73596f512c2b7ea",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/smooth-function-projection.json"
        },
        "method_ids": [
          "legendre-basis",
          "nodal-basis"
        ],
        "name": {
          "en": "Smooth function: Legendre projection and GLL interpolation",
          "ja": "滑らかな関数：Legendre射影とGLL補間"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/smooth-function-projection/result.json",
            "sha256": "01bb01058f8560c7faed4f894a4dad0502063030f8d3dfcdfcfbdccd03b83b88",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/smooth-function-projection/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/smooth-function-projection/solution.csv",
            "sha256": "daaafe581284177c87cfa7da6449f2aa697fdeb74c4aae28744a0e2e74305a08",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/smooth-function-projection/solution.csv"
          }
        ],
        "problem_id": "smooth-function-projection",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/"
        },
        "reference_notes": {
          "en": "CSV provides 201 aligned projection/interpolation/exp(x) rows per degree. JSON records degree-wise L2 errors, coefficient differences, orthogonality and 64/96-point quadrature agreement.",
          "ja": "CSVは次数ごとに201点、各行で射影値・GLL補間値・exp(x)を整列。次数別L2誤差、係数差、直交性残差、64/96点求積の差はJSONに記録する。"
        },
        "reference_type": "analytic-function-and-quadrature",
        "references": [
          {
            "description": {
              "en": "CSV provides 201 aligned projection/interpolation/exp(x) rows per degree. JSON records degree-wise L2 errors, coefficient differences, orthogonality and 64/96-point quadrature agreement.",
              "ja": "CSVは次数ごとに201点、各行で射影値・GLL補間値・exp(x)を整列。次数別L2誤差、係数差、直交性残差、64/96点求積の差はJSONに記録する。"
            },
            "type": "analytic-function-and-quadrature",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/smooth-function-projection/result.json"
          },
          {
            "description": {
              "en": "Direct exp(x) evaluation plus different high-order quadrature and a separate three-term recurrence recompute modal coefficients; the reference does not reuse the projection's own quadrature.",
              "ja": "exp(x)を直接評価し、異なる高次求積と独立の三項再帰でモード係数を求め直す。射影自身の求積値の再利用による自明な一致ではない。"
            },
            "type": "analytic-function-and-quadrature",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/"
          },
          {
            "description": {
              "en": "Existing basis-method reference for Legendre modal and GLL nodal formulations, without a historical-origin claim.",
              "ja": "既存基底項目のLegendreモード・GLL節点表現の文献。多項式基底の歴史的起源の主張には用いない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/j.jcp.2014.12.012"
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
          "en": "L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature.",
          "ja": "exp(x)を次数2/4/6/8でL2射影し、同じ次数のGLL節点補間と比較する。実装の32点Gaussとは別の64/96点求積と独立Legendre再帰式で係数・直交性・誤差を確認する。"
        },
        "shared_runner_cases": [
          "smooth-function-projection"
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
          "en": "Dimensionless reference coordinate ξ and exp(ξ); L2 errors use unit-weight interval integration.",
          "ja": "参照座標ξとexp(ξ)は無次元。L2誤差は重み1の区間積分から計算する。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000144",
      "NMA-S-000012",
      "nma-method-legendre-basis",
      "nma-method-nodal-basis"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/11",
        "record_sha256": "90ac76a68482333a78fc1b0cd45b9edc572f9f0a3ac076ba1e78a47a0fae3cc4",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Reference interval [−1,1] and unit-weight Legendre inner product; GLL has p+1 nodes. Agreement of higher-order rules supports reference accuracy but is not an exact-integration claim for arbitrary functions. The 201 output points are separate from error quadrature.",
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
      "title": "Smooth function: Legendre projection and GLL interpolation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000154"
    },
    "coverage": "Resource metadata for case smooth-function-projection. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000154.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000154-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Reference interval [−1,1] and unit-weight Legendre inner product; GLL has p+1 nodes. Agreement of higher-order rules supports reference accuracy but is not an exact-integration claim for arbitrary functions. The 201 output points are separate from error quadrature.",
        "keywords": [
          "case",
          "smooth-function-projection",
          "滑らかな関数：Legendre射影とGLL補間",
          "Smooth function: Legendre projection and GLL interpolation",
          "legendre-basis",
          "nodal-basis",
          "NMA-C-000154"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Smooth function: Legendre projection and GLL interpolation",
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
  "id": "NMA-C-000154",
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
    "smooth-function-projection",
    "滑らかな関数：Legendre射影とGLL補間",
    "Smooth function: Legendre projection and GLL interpolation",
    "legendre-basis",
    "nodal-basis",
    "NMA-C-000154"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Smooth function: Legendre projection and GLL interpolation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000154",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000144",
      "target_label": "Polynomial interpolation and projection of a smooth function",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-legendre-basis",
      "target_label": "Legendre modal basis / orthonormal scaling",
      "type": "references"
    },
    {
      "target": "nma-method-nodal-basis",
      "target_label": "Lagrange nodal basis / GLL collocation",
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

# Smooth function: Legendre projection and GLL interpolation

Metadata record describing an atlas case resource. L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Reference interval [−1,1] and unit-weight Legendre inner product; GLL has p+1 nodes. Agreement of higher-order rules supports reference accuracy but is not an exact-integration claim for arbitrary functions. The 201 output points are separate from error quadrature.

## Identity and scope

- Card ID: NMA-C-000154
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/11
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

滑らかな関数：Legendre射影とGLL補間

exp(x)を次数2/4/6/8でL2射影し、同じ次数のGLL節点補間と比較する。実装の32点Gaussとは別の64/96点求積と独立Legendre再帰式で係数・直交性・誤差を確認する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000144 — Polynomial interpolation and projection of a smooth function
- NMA-S-000012 — Shared numerical-methods package
- nma-method-legendre-basis — Legendre modal basis / orthonormal scaling
- nma-method-nodal-basis — Lagrange nodal basis / GLL collocation
