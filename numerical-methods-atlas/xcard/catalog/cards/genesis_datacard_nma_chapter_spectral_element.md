---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Spectral elements: high-order finite elements and 2D Poisson\". Linked methods: Spectral element method (SEM); Continuous P1 Galerkin FEM; Discontinuous Galerkin / Legendre. Linked equations: Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Linked references: 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D Poisson / single sine mode, including FEM — references and comparison conditions; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference. Scope of linked resources: Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Linked code: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; Spectral element method (SEM) — code and checks. Scope of linked resources: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements. Linked figures: 2D Poisson / single sine mode, including FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "spectral-element",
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
      "en": "Spectral elements: high-order finite elements and 2D Poisson",
      "ja": "スペクトル要素法：高次の有限要素と2D Poisson"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter spectral-element. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "spectral-element",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "sem-poisson-2d",
                "method_ids": [
                  "spectral-element",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
                  "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較"
                },
                "note": {
                  "en": "Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
                  "ja": "単位正方形の正弦製造解をGLLスペクトル要素法と既存P1三角形FEMで解きます。自由未知数を揃えたh細分化と、固定要素数でのp=1〜6を分けて測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-spectral-element",
                "method_ids": [
                  "spectral-element"
                ],
                "name": {
                  "en": "Spectral element method (SEM) — code and checks",
                  "ja": "スペクトル要素法（SEM）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spectral-element/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spectral-element/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "context_chapter_id": "spectral-element",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "id": "formulation-sem-poisson-2d",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. C0 tensor Qp Lagrange SEM with p+1 Legendre GLL nodes/quadrature, sparse stiffness assembly and a SciPy direct solve. At p=2 use2/4/8 elements per axis; separately fix2x2 elements and p=1..6. Execute the byte-identical published Numart triangle P1 FEM/GMRES at4/8/16 subdivisions, matching9/49/225 free unknowns.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 SEMはC0連続なテンソル積Qp Lagrange基底・p+1個のLegendre GLL節点と求積、疎な剛性行列・SciPy直接解法を使用。p=2で各方向2/4/8要素、別に2×2要素でp=1〜6。公開済みNumartのP1 FEM・GMRESをファイルのバイト列を保持して4/8/16分割で実行し、両者の自由未知数9/49/225を一致させます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en#sem-poisson-2d-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja#sem-poisson-2d-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "context_chapter_id": "spectral-element",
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
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "id": "sem-poisson-2d",
                "image": {
                  "caption": {
                    "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement: saved validation figure for this execution.",
                    "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較：この実行例の保存済み検証図。"
                  },
                  "height": 1260,
                  "kind": "case-validation",
                  "sha256": "fdad68cc85073ba5d51bc9b48b34c116896d2c99cf497bdda32faa2d27481ef7",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png",
                  "width": 1650
                },
                "name": {
                  "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
                  "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. The saved validation figure for this execution itself.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 この実行例自身の保存済み検証図です。"
                },
                "problem_id": "poisson-2d-sine",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png"
                }
              }
            ],
            "methods": [
              {
                "id": "spectral-element",
                "name": {
                  "en": "Spectral element method (SEM)",
                  "ja": "スペクトル要素法（SEM）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spectral-element/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spectral-element/?lang=ja"
                }
              },
              {
                "id": "p1-fem",
                "name": {
                  "en": "Continuous P1 Galerkin FEM",
                  "ja": "連続P1 Galerkin有限要素法"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja"
                }
              },
              {
                "id": "dg",
                "name": {
                  "en": "Discontinuous Galerkin / Legendre",
                  "ja": "不連続Galerkin法／Legendre"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "sem-poisson-2d",
                "name": {
                  "en": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
                  "ja": "2D Poisson正弦製造解：SEMとP1 FEMの共通参照"
                },
                "note": {
                  "en": "Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
                  "ja": "製造解 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sem-poisson-2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sem-poisson-2d-ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "id": "problem-poisson-2d-sine",
                "name": {
                  "en": "2D Poisson / single sine mode, including FEM — references and comparison conditions",
                  "ja": "2次元Poisson・正弦単一モード（FEMを含む）：参照・比較条件"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Use sin(πx)sin(πy) on the unit square to check finite-difference and continuous-P1 FEM mesh errors, plus the supplemental AMG example's discrete reference. The added amg-conditioning case uses known algebraic solutions for conditioning/residual diagnostics and has no physical-problem binding. Its results are not borrowed as evidence for this Poisson problem’s mesh accuracy or independent reference. Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 単位正方形の製造解sin(πx)sin(πy)を使い、差分・連続P1 FEMの格子誤差と、補助AMG例の離散参照を確認します。 追加のamg-conditioningは既知の代数解を使う条件数・残差診断で、物理問題への紐付けはありません。このPoisson問題の格子精度・独立参照の証拠として流用しません。 解析的な正弦製造解と勾配を参照し、GLL節点とは異なる高次Gauss点で連続L2誤差・H1半ノルムを積分。h/p収束・自由未知数を揃えた誤差・境界値・真の残差を検査し、実際の2D場とP1の頂点・三角形・解をNPZに保存。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "context_problem_id": "poisson-2d-sine",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. The card is 1D sin(πx); this test is 2D sin(πx)sin(πy). Dimension, forcing and FEM error norms differ.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 カードは1次元sin(πx)、こちらは2次元sin(πx)sin(πy)です。次元・右辺・FEMの誤差ノルムは異なります。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "context_problem_id": "poisson-2d-sine",
                "id": "sem-poisson-2d",
                "name": {
                  "en": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
                  "ja": "2D Poisson正弦製造解：SEMとP1 FEMの共通参照"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 製造解 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sem-poisson-2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sem-poisson-2d-ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "id": "validation-sem-poisson-2d",
                "name": {
                  "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement — references and checks",
                  "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較：参照・検証"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 解析的な正弦製造解と勾配を参照し、GLL節点とは異なる高次Gauss点で連続L2誤差・H1半ノルムを積分。h/p収束・自由未知数を揃えた誤差・境界値・真の残差を検査し、実際の2D場とP1の頂点・三角形・解をNPZに保存。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en#sem-poisson-2d-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja#sem-poisson-2d-ja-validation"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "context_execution_id": "sem-poisson-2d",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. The card is 1D sin(πx); this test is 2D sin(πx)sin(πy). Dimension, forcing and FEM error norms differ.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 カードは1次元sin(πx)、こちらは2次元sin(πx)sin(πy)です。次元・右辺・FEMの誤差ノルムは異なります。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "context_chapter_id": "spectral-element",
                "context_execution_id": "sem-poisson-2d",
                "id": "sem-poisson-2d",
                "name": {
                  "en": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
                  "ja": "2D Poisson正弦製造解：SEMとP1 FEMの共通参照"
                },
                "note": {
                  "en": "Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
                  "ja": "新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。 製造解 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sem-poisson-2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sem-poisson-2d-ja"
                }
              }
            ]
          },
          "id": "spectral-element",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 新しい固定入力を実行した範囲で、手法・式・既存の物理問題・解析/製造参照・配布コードを対応させます。関連する外部ソフトの動作検証は含みません。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/spectral-element/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spectral-element/"
        },
        "title": {
          "en": "Spectral elements: high-order finite elements and 2D Poisson",
          "ja": "スペクトル要素法：高次の有限要素と2D Poisson"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/spectral-element",
        "record_sha256": "46a805ef7869b1ee0db40c68f326eefdd42a2ba543d6ba6e5f1e1ee646b7f83f",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/spectral-element/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spectral-element/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Spectral elements: high-order finite elements and 2D Poisson\". Linked methods: Spectral element method (SEM); Continuous P1 Galerkin FEM; Discontinuous Galerkin / Legendre. Linked equations: Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Linked references: 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D Poisson / single sine mode, including FEM — references and comparison conditions; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference. Scope of linked resources: Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Linked code: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; Spectral element method (SEM) — code and checks. Scope of linked resources: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements. Linked figures: 2D Poisson / single sine mode, including FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Representative test-problem figure; the problem page records conditions and provenance.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Spectral elements: high-order finite elements and 2D Poisson",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-spectral-element"
    },
    "coverage": "Resource metadata for chapter spectral-element. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_spectral_element.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-spectral-element-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Spectral elements: high-order finite elements and 2D Poisson\". Linked methods: Spectral element method (SEM); Continuous P1 Galerkin FEM; Discontinuous Galerkin / Legendre. Linked equations: Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Linked references: 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D Poisson / single sine mode, including FEM — references and comparison conditions; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference. Scope of linked resources: Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Linked code: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; Spectral element method (SEM) — code and checks. Scope of linked resources: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements. Linked figures: 2D Poisson / single sine mode, including FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "spectral-element",
          "スペクトル要素法：高次の有限要素と2D Poisson",
          "Spectral elements: high-order finite elements and 2D Poisson",
          "nma-chapter-spectral-element"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Spectral elements: high-order finite elements and 2D Poisson",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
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
  "id": "nma-chapter-spectral-element",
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
    "chapter",
    "spectral-element",
    "スペクトル要素法：高次の有限要素と2D Poisson",
    "Spectral elements: high-order finite elements and 2D Poisson",
    "nma-chapter-spectral-element"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Spectral elements: high-order finite elements and 2D Poisson",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-spectral-element",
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

# Spectral elements: high-order finite elements and 2D Poisson

NaN metadata entry for the chapter "Spectral elements: high-order finite elements and 2D Poisson". Linked methods: Spectral element method (SEM); Continuous P1 Galerkin FEM; Discontinuous Galerkin / Legendre. Linked equations: Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Linked references: 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D Poisson / single sine mode, including FEM — references and comparison conditions; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference. Scope of linked resources: Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Linked code: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; Spectral element method (SEM) — code and checks. Scope of linked resources: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements. Linked figures: 2D Poisson / single sine mode, including FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Scope of linked resources: Explicitly connects the newly executed fixed inputs to methods, equations, existing physical problems, analytic/manufactured references and release code. It does not validate related external software. Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-spectral-element
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/spectral-element
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

スペクトル要素法：高次の有限要素と2D Poisson



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
