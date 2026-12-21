---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors. Constant-coefficient −Δu=2π²sin(πx)sin(πy). CG/MG solve the same five-point SPD system to relative tolerance 1e-11. FEM uses existing continuous P1, diagonally split triangles and ILU(0)-GMRES. FEM errors use a separate Duffy map and eight-point product Gauss quadrature.",
      "ja": "単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000121",
      "kind": "case",
      "legacy_ids": [
        "poisson-2d-sine"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000121/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "b6030df6d92bb66d02442499ac45698aae233b46b8b45acf0683c3b117155bbb"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/poisson-2d-sine.json",
              "role": "input",
              "sha256": "e4928dda7da5eb43bbb33c8739be6d8cc28e0bd6bed9ba6635899daad4c1c244"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000121/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "e6fec0fd0365a305a209dc8f84fa7101085bbae9cef302c3a0fadcfca50a6a15"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000121/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000121/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "0986237a625eef4025a81b7f92072d71ab00a1fde7412bb64c322f42b2bbdd0e"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/poisson-2d-sine.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "c49126a39ad6901c6cee1c5783ec13cd7f92a6daac5c0813825a0a9afae599d4"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/poisson-2d-sine/result.json",
              "role": "reference",
              "sha256": "39179b7788166fd3835efd060b0fd899e321744fb43ba302c8899db5e40ed010"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/poisson-2d-sine/result.json",
              "role": "saved-result",
              "sha256": "39179b7788166fd3835efd060b0fd899e321744fb43ba302c8899db5e40ed010"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "2D Poisson: CG, multigrid and P1 FEM",
            "ja": "2次元Poisson：CG・多重格子とP1 FEM"
          },
          "problem_refs": [
            "NMA-P-000002@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "poisson-2d-sine",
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
      "en": "2D Poisson: CG, multigrid and P1 FEM",
      "ja": "2次元Poisson：CG・多重格子とP1 FEM"
    },
    "original_metadata_description": {
      "en": "Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
      "ja": "単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Constant-coefficient −Δu=2π²sin(πx)sin(πy). CG/MG solve the same five-point SPD system to relative tolerance 1e-11. FEM uses existing continuous P1, diagonally split triangles and ILU(0)-GMRES. FEM errors use a separate Duffy map and eight-point product Gauss quadrature.",
          "ja": "定係数 −Δu=2π²sin(πx)sin(πy)。CG/MGは同じ五点SPD系を相対許容値1e-11で解く。FEMは既存の連続P1・対角三角形分割・ILU(0)付きGMRES。FEM誤差は別のDuffy写像と8点積Gauss求積で評価する。"
        },
        "boundaries": {
          "en": "u=0 around [0,1]². FEM assembled residuals use interior degrees of freedom, excluding boundary reactions.",
          "ja": "正方形[0,1]²の全周でu=0。FEMの組立て残差は内部自由度だけで評価し、境界反力は除く。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "CG continuous-solution maximum error, allowing margin for the second-order sine-mode error on 63 interior nodes.",
              "ja": "CGの連続解最大誤差。63内部点で正弦モードの2次差分誤差に余裕を持たせる。"
            },
            "id": "cg-continuous-error",
            "pointer": "/metrics/fd_finest_cg_linf_error",
            "tolerance": 0.0003
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Multigrid continuous-solution maximum error for the same discrete problem as CG.",
              "ja": "多重格子の連続解最大誤差。CGと同じ離散問題を使う。"
            },
            "id": "mg-continuous-error",
            "pointer": "/metrics/fd_finest_multigrid_linf_error",
            "tolerance": 0.0003
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Both CG and multigrid maximum errors show second-order refinement.",
              "ja": "CGと多重格子の最大誤差がともに2次収束する。"
            },
            "id": "fd-second-order",
            "pointer": "/metrics/fd_minimum_observed_order",
            "tolerance": 1.9
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Relative residual from a separately evaluated five-point stencil; the check leaves margin above the 1e-11 solver target.",
              "ja": "独立な五点差分で再計算した相対残差。内部停止1e-11より緩い再評価上限。"
            },
            "id": "fd-discrete-residual",
            "pointer": "/metrics/fd_maximum_true_relative_residual",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "CG/multigrid agreement for the same five-point system; this is a numerical cross-check, separate from the analytic solution.",
              "ja": "同じ五点差分解を求めるCGと多重格子の一致。連続解参照とは区別する。"
            },
            "id": "matched-fd-solutions",
            "pointer": "/metrics/fd_maximum_cg_multigrid_difference",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Element-interior L2 error for the 16-subdivision P1 mesh, not a nodal maximum norm.",
              "ja": "16分割P1要素の要素内L2誤差。節点最大誤差ではない。"
            },
            "id": "fem-l2-error",
            "pointer": "/metrics/fem_finest_l2_error",
            "tolerance": 0.01
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "H1 seminorm of the P1 gradient error on the 16-subdivision mesh, separate from L2 value error.",
              "ja": "16分割P1要素の勾配誤差のH1半ノルム。L2誤差と分ける。"
            },
            "id": "fem-h1-seminorm-error",
            "pointer": "/metrics/fem_finest_h1_seminorm_error",
            "tolerance": 0.3
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Checks the expected order-two P1 L2 refinement for the smooth solution.",
              "ja": "滑らかな解に対するP1のL2誤差の期待次数2を確認する。"
            },
            "id": "fem-second-order-l2",
            "pointer": "/metrics/fem_minimum_l2_order",
            "tolerance": 1.8
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Checks the expected order-one P1 H1-seminorm refinement for the smooth solution.",
              "ja": "滑らかな解に対するP1のH1半ノルム誤差の期待次数1を確認する。"
            },
            "id": "fem-first-order-h1",
            "pointer": "/metrics/fem_minimum_h1_seminorm_order",
            "tolerance": 0.9
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Assembled stiffness residual on interior degrees of freedom; boundary reactions are excluded.",
              "ja": "組立て剛性行列の内部自由度残差。境界行の反力を残差に混ぜない。"
            },
            "id": "fem-assembled-residual",
            "pointer": "/metrics/fem_maximum_interior_true_relative_residual",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Zero Dirichlet values around the P1 domain boundary.",
              "ja": "P1要素の全周零Dirichlet条件。"
            },
            "id": "fem-dirichlet-boundary",
            "pointer": "/metrics/fem_boundary_maximum_absolute_value",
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
            "expected": "e4928dda7da5eb43bbb33c8739be6d8cc28e0bd6bed9ba6635899daad4c1c244",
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
            "https://doi.org/10.6028/jres.049.044",
            "https://doi.org/10.1090/S0025-5718-1977-0431719-X",
            "https://doi.org/10.1090/S0002-9904-1943-07818-4"
          ],
          "title": {
            "en": "2D Poisson: CG, multigrid and P1 FEM",
            "ja": "2次元Poisson：CG・多重格子とP1 FEM"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#poisson-2d-sine-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/poisson-2d-sine.json --output output-poisson-2d-sine",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/poisson-2d-sine.json",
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
        "execution_group": "poisson-2d-sine",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject non-nested FD grids or changed equations/boundaries. Limited to smooth-sine refinement, not general geometry, singular solutions or anisotropy. Rapid one-eigenmode CG termination is not a speed benchmark. Do not equate the distinct FD/FEM error norms.",
          "ja": "非入れ子FD格子、異なる境界や方程式を拒否。滑らかな正弦解の次数確認に限定し、一般領域・特異解・異方性を保証しない。単一固有モードなのでCGの速い終了を速度比較に用いない。FD/FEMの異なる誤差ノルムを直接同列に扱わない。"
        },
        "id": "poisson-2d-sine",
        "inputs": {
          "path": "recipes/poisson-2d-sine.json",
          "sha256": "e4928dda7da5eb43bbb33c8739be6d8cc28e0bd6bed9ba6635899daad4c1c244",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/poisson-2d-sine.json"
        },
        "method_ids": [
          "cg",
          "multigrid",
          "p1-fem"
        ],
        "name": {
          "en": "2D Poisson: CG, multigrid and P1 FEM",
          "ja": "2次元Poisson：CG・多重格子とP1 FEM"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/poisson-2d-sine/result.json",
            "sha256": "39179b7788166fd3835efd060b0fd899e321744fb43ba302c8899db5e40ed010",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/poisson-2d-sine/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/poisson-2d-sine/solution.csv",
            "sha256": "04802e821c7504ac6c9978eafeb8465b393c79301a327462a4847f308f23df15",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/poisson-2d-sine/solution.csv"
          }
        ],
        "problem_id": "poisson-2d-sine",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/fem/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fem/"
        },
        "reference_notes": {
          "en": "CSV method_code: 0=CG, 1=multigrid, 2=P1 FEM. Each finest mesh includes boundaries and a coordinate-aligned analytic value. resolution means FD interior nodes per axis or FEM subdivisions before diagonal splitting.",
          "ja": "CSVのmethod_codeは0=CG、1=多重格子、2=P1 FEM。各方式の最細格子と境界点で、同一行座標の解析解を付す。resolutionはFDで内部点数、FEMで三角形分割前の軸方向分割数。"
        },
        "reference_type": "analytic-solution",
        "references": [
          {
            "description": {
              "en": "CSV method_code: 0=CG, 1=multigrid, 2=P1 FEM. Each finest mesh includes boundaries and a coordinate-aligned analytic value. resolution means FD interior nodes per axis or FEM subdivisions before diagonal splitting.",
              "ja": "CSVのmethod_codeは0=CG、1=多重格子、2=P1 FEM。各方式の最細格子と境界点で、同一行座標の解析解を付す。resolutionはFDで内部点数、FEMで三角形分割前の軸方向分割数。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/poisson-2d-sine/result.json"
          },
          {
            "description": {
              "en": "Independently evaluate the analytic solution/gradient; FEM L2/H1 values use element quadrature, not an exact-integration claim.",
              "ja": "解析解とその勾配を独立に評価する。FEMのL2/H1は要素内求積であり厳密積分との主張ではない。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/fem/"
          },
          {
            "description": {
              "en": "Existing CG primary reference; one-mode iteration counts are not a general performance benchmark.",
              "ja": "既存CG項目の一次文献。単一モードの反復数を一般性能とは解釈しない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.6028/jres.049.044"
          },
          {
            "description": {
              "en": "Existing multigrid reference; this recipe is limited to the fixed-hierarchy V-cycle.",
              "ja": "既存多重格子項目の文献。本例は固定階層V-cycleに限定。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1090/S0025-5718-1977-0431719-X"
          },
          {
            "description": {
              "en": "Existing P1 reference for piecewise-linear variational approximation; not attribution of every modern code component to the original paper.",
              "ja": "既存P1要素項目の区分線形変分近似の文献。現コードの全アルゴリズムを原論文へ帰属しない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1090/S0002-9904-1943-07818-4"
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
          "en": "Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
          "ja": "単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。"
        },
        "shared_runner_cases": [
          "poisson-2d-sine"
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
          "en": "Dimensionless unit-length domain and u. L2 integrates value error over area; H1 seminorm integrates gradient error, separately from nodal maximum or plain array norms.",
          "ja": "領域長1・uとも無次元。L2は値の面積積分ノルム、H1半ノルムは勾配誤差の面積積分であり、節点最大誤差や単純な配列ノルムと区別する。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000002",
      "NMA-S-000012",
      "nma-method-cg",
      "nma-method-multigrid",
      "nma-method-p1-fem"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/7",
        "record_sha256": "380e9bc78750ca56754cda2010627f788312574a240847702622ba27d4cf892d",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/fem/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fem/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors. Constant-coefficient −Δu=2π²sin(πx)sin(πy). CG/MG solve the same five-point SPD system to relative tolerance 1e-11. FEM uses existing continuous P1, diagonally split triangles and ILU(0)-GMRES. FEM errors use a separate Duffy map and eight-point product Gauss quadrature.",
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
      "title": "2D Poisson: CG, multigrid and P1 FEM",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000121"
    },
    "coverage": "Resource metadata for case poisson-2d-sine. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000121.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000121-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors. Constant-coefficient −Δu=2π²sin(πx)sin(πy). CG/MG solve the same five-point SPD system to relative tolerance 1e-11. FEM uses existing continuous P1, diagonally split triangles and ILU(0)-GMRES. FEM errors use a separate Duffy map and eight-point product Gauss quadrature.",
        "keywords": [
          "case",
          "poisson-2d-sine",
          "2次元Poisson：CG・多重格子とP1 FEM",
          "2D Poisson: CG, multigrid and P1 FEM",
          "cg",
          "multigrid",
          "p1-fem",
          "NMA-C-000121"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D Poisson: CG, multigrid and P1 FEM",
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
  "id": "NMA-C-000121",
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
    "poisson-2d-sine",
    "2次元Poisson：CG・多重格子とP1 FEM",
    "2D Poisson: CG, multigrid and P1 FEM",
    "cg",
    "multigrid",
    "p1-fem",
    "NMA-C-000121"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D Poisson: CG, multigrid and P1 FEM",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000121",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000002",
      "target_label": "2D Poisson / single sine mode, including FEM",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-cg",
      "target_label": "Conjugate gradients",
      "type": "references"
    },
    {
      "target": "nma-method-multigrid",
      "target_label": "Geometric multigrid V-cycle",
      "type": "references"
    },
    {
      "target": "nma-method-p1-fem",
      "target_label": "Continuous P1 Galerkin FEM",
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

# 2D Poisson: CG, multigrid and P1 FEM

Metadata record describing an atlas case resource. Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors. Constant-coefficient −Δu=2π²sin(πx)sin(πy). CG/MG solve the same five-point SPD system to relative tolerance 1e-11. FEM uses existing continuous P1, diagonally split triangles and ILU(0)-GMRES. FEM errors use a separate Duffy map and eight-point product Gauss quadrature.

## Identity and scope

- Card ID: NMA-C-000121
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/7
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

2次元Poisson：CG・多重格子とP1 FEM

単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000002 — 2D Poisson / single sine mode, including FEM
- NMA-S-000012 — Shared numerical-methods package
- nma-method-cg — Conjugate gradients
- nma-method-multigrid — Geometric multigrid V-cycle
- nma-method-p1-fem — Continuous P1 Galerkin FEM
