---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Poisson / manufactured sine\". Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Model identifier: poisson. Reference formula: u = sin(πx); −u_xx = f = π² sin(πx). Published parameters: {}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "poisson-manufactured",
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
      "en": "Poisson / manufactured sine",
      "ja": "Poisson／正弦波の製造解"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution poisson-manufactured. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution.",
          "ja": "両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Inherited current bibliography metadata: Author-maintained book list checked for year, title, DOI and companion materials. Reading reference for consistency, stability, boundary-value problems and time stepping; full book not audited here. No new full-text reading in this migration; this source is not claimed as the original exact solution.",
            "role": "textbook-background",
            "title": "LeVeque, Randall J. (2007), Finite Difference Methods for Ordinary and Partial Differential Equations: Steady-State and Time-Dependent Problems",
            "url": "https://doi.org/10.1137/1.9780898717839"
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u = sin(πx); −u_xx = f = π² sin(πx)",
        "id": "poisson-manufactured",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "poisson",
        "parameters": {},
        "reading": {
          "en": "/numerical-methods-atlas/en/read/reference-solutions/",
          "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
        },
        "reference_class": "manufactured",
        "reference_contract": {
          "class": "manufactured",
          "fixed_parameters": {},
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 x coordinates on [0.0, 1.0], t=0.0. Components: u. Conserved cell averages are a distinct evaluation.",
            "ja": "保存済みのx方向401点、範囲[0.0, 1.0]、時刻t=0.0での点値です。保存量のセル平均とは区別します。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=ja"
                },
                "id": "poisson-1d-dirichlet",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/poisson-1d-dirichlet.json",
                "kind": "common",
                "method_ids": [
                  "thomas"
                ],
                "name": {
                  "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
                  "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
                },
                "scope": {
                  "en": "Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
                  "ja": "既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja"
                },
                "id": "pinn-poisson",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pinn-operators",
                  "thomas"
                ],
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "scope": {
                  "en": "Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.",
                  "ja": "3固定seedの49パラメータPINNを解析解・FDと比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja"
            },
            "id": "poisson-1d-dirichlet",
            "image": {
              "caption": {
                "en": "Stored error versus resolution for the 1D Dirichlet manufactured solution.",
                "ja": "保存済み1次元Dirichlet製造解の誤差と格子数。"
              },
              "height": 494,
              "sha256": "981d432e8b2d984d5716570f9ecb747e06d92e9a1d2e68577e3f051846930d89",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-dirichlet.png",
              "width": 832
            },
            "name": {
              "en": "1D Poisson / smooth Dirichlet manufactured solutions",
              "ja": "1次元Poisson・Dirichlet製造解"
            },
            "note": {
              "en": "It matches the single-sine common fixed input, but saved comparisons also contain composite-sine manufactured forcing. Zero Dirichlet boundaries do not make all sources identical.",
              "ja": "単一sin(πx)の共通固定入力とは一致しますが、保存比較図は複合正弦製造解も含みます。同じ零Dirichletでも全ソースが同一ではありません。"
            },
            "relation": "related-model"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=ja"
            },
            "id": "poisson-1d-neumann",
            "image": {
              "caption": {
                "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
              },
              "height": 494,
              "sha256": "73db24580a4315f62266a70377c4b8027651f05e8b4514eb676426000d2a17c3",
              "source_kind": "computed-preview",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-neumann.png",
              "width": 832
            },
            "name": {
              "en": "1D Poisson / pure Neumann boundaries",
              "ja": "1次元Poisson・純Neumann境界"
            },
            "note": {
              "en": "The card is sin(πx) with zero Dirichlet boundaries; this test uses f=-2, pure Neumann data and a mean gauge.",
              "ja": "参照カードはsin(πx)・零Dirichlet、こちらはf=-2・純Neumann・平均ゲージです。"
            },
            "relation": "related-model"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=ja"
            },
            "id": "poisson-1d-mixed",
            "image": {
              "caption": {
                "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
              },
              "height": 494,
              "sha256": "58bc225ec345001636ded456cf203fb4c260e032c03e80f5cd7f7b741e2231ba",
              "source_kind": "computed-preview",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-mixed.png",
              "width": 832
            },
            "name": {
              "en": "1D Poisson / mixed Dirichlet-Neumann boundaries",
              "ja": "1次元Poisson・Dirichlet/Neumann混合境界"
            },
            "note": {
              "en": "The card is a zero-Dirichlet sine solution; this test uses mixed boundaries and 1+x².",
              "ja": "参照カードは零Dirichletの正弦解、こちらは混合境界の1+x²です。"
            },
            "relation": "related-model"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=ja"
            },
            "id": "poisson-1d-robin",
            "image": {
              "caption": {
                "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
              },
              "height": 494,
              "sha256": "68bb9ca30674c292b32e863f3e3d3a9d463b271f4732c600dda23e3256652d8b",
              "source_kind": "computed-preview",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-robin.png",
              "width": 832
            },
            "name": {
              "en": "1D Poisson / Robin manufactured solutions",
              "ja": "1次元Poisson・Robin境界の製造解"
            },
            "note": {
              "en": "The card is a zero-Dirichlet sine solution; this test uses Robin boundaries and exp(x).",
              "ja": "参照カードは零Dirichletの正弦解、こちらはRobin境界のexp(x)です。"
            },
            "relation": "related-model"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=ja"
            },
            "id": "poisson-2d-broad",
            "image": {
              "caption": {
                "en": "Stored broad smooth forcing and discrete Poisson solution.",
                "ja": "保存済みの広帯域ソースと離散Poisson解。"
              },
              "height": 562,
              "sha256": "911131f2907f0eeeab7e1eddab91ac42ed3fd027dda1d129d28e930f83c75cbd",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/poisson-comparison/manufactured-63-fields.png",
              "width": 1375
            },
            "name": {
              "en": "2D Poisson / broad smooth manufactured forcing",
              "ja": "2次元Poisson・広帯域の滑らかな製造解"
            },
            "note": {
              "en": "Both use manufactured Poisson solutions, but the card is a 1D single sine while this test uses a smooth composite 2D source.",
              "ja": "同じPoisson製造解の考え方ですが、カードは1次元単一正弦、こちらは2次元の滑らかな複合ソースです。"
            },
            "relation": "related-model"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=ja"
                },
                "id": "poisson-2d-sine",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/poisson-2d-sine.json",
                "kind": "common",
                "method_ids": [
                  "cg",
                  "multigrid",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D Poisson: CG, multigrid and P1 FEM",
                  "ja": "2次元Poisson：CG・多重格子とP1 FEM"
                },
                "scope": {
                  "en": "Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
                  "ja": "単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=ja"
                },
                "id": "sa-amg",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "amg"
                ],
                "name": {
                  "en": "Matrix-based AMG: distinguish residual and solution error",
                  "ja": "行列から粗視化するAMG：残差と解誤差を分ける"
                },
                "scope": {
                  "en": "Build a smoothed-aggregation hierarchy from an SPD matrix alone and run V-cycles. Problems with 7², 15² and 31² unknowns distinguish independent sparse direct solutions, analytic discrete sine modes and second-order convergence to the continuum solution.",
                  "ja": "正方形Poisson問題から得たSPD行列だけを階層構築へ渡し、平滑化集約AMGのV-cycleを実行します。7²・15²・31²未知数で独立疎行列直接解、解析的な離散正弦モード、連続解への2次収束を分けて検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja"
                },
                "id": "sem-poisson-2d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "spectral-element",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
                  "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較"
                },
                "scope": {
                  "en": "Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
                  "ja": "単位正方形の正弦製造解をGLLスペクトル要素法と既存P1三角形FEMで解きます。自由未知数を揃えたh細分化と、固定要素数でのp=1〜6を分けて測ります。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=ja"
            },
            "id": "poisson-2d-sine",
            "image": {
              "caption": {
                "en": "Stored triangular-FEM solution and error for the same sine manufactured problem.",
                "ja": "同じ正弦製造解を解く、三角形有限要素の保存解と誤差。"
              },
              "height": 690,
              "sha256": "5cb31b1cb182fa6509de11f0cafcc2368b9136b46d625bc6183df2a648f9af29",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/field-fem-poisson.png",
              "width": 1575
            },
            "name": {
              "en": "2D Poisson / single sine mode, including FEM",
              "ja": "2次元Poisson・正弦単一モード（FEMを含む）"
            },
            "note": {
              "en": "The card is 1D sin(πx); this test is 2D sin(πx)sin(πy). Dimension, forcing and FEM error norms differ.",
              "ja": "カードは1次元sin(πx)、こちらは2次元sin(πx)sin(πy)です。次元・右辺・FEMの誤差ノルムは異なります。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://doi.org/10.1137/1.9780898717839"
        ],
        "title": {
          "en": "Poisson / manufactured sine",
          "ja": "Poisson／正弦波の製造解"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=poisson-manufactured",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=poisson-manufactured"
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
        "pointer": "/cases/14",
        "record_sha256": "11d18805b01c8514f23576a407b60beee1d44aee8bbc0618761fa068f5933d99",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/reference-solutions/",
      "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Poisson / manufactured sine\". Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Model identifier: poisson. Reference formula: u = sin(πx); −u_xx = f = π² sin(πx). Published parameters: {}.",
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
      "title": "Poisson / manufactured sine",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poisson-manufactured"
    },
    "coverage": "Resource metadata for reference-solution poisson-manufactured. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_poisson_manufactured.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-poisson-manufactured-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Poisson / manufactured sine\". Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Model identifier: poisson. Reference formula: u = sin(πx); −u_xx = f = π² sin(πx). Published parameters: {}.",
        "keywords": [
          "reference-solution",
          "poisson-manufactured",
          "Poisson／正弦波の製造解",
          "Poisson / manufactured sine",
          "nma-reference-solution-poisson-manufactured"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Poisson / manufactured sine",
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
  "id": "nma-reference-solution-poisson-manufactured",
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
    "poisson-manufactured",
    "Poisson／正弦波の製造解",
    "Poisson / manufactured sine",
    "nma-reference-solution-poisson-manufactured"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Poisson / manufactured sine",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poisson-manufactured",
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

# Poisson / manufactured sine

NaN metadata entry for the reference solution "Poisson / manufactured sine". Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Model identifier: poisson. Reference formula: u = sin(πx); −u_xx = f = π² sin(πx). Published parameters: {}.

## Identity and scope

- Card ID: nma-reference-solution-poisson-manufactured
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/14
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Poisson／正弦波の製造解



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
