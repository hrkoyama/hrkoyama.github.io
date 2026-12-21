---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Corner singularities, curved coordinates and Neumann/Robin boundaries\". Linked methods: Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients; Centered spatial difference; Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients. Scope of linked resources: Assemble physical P1 gradients/areas, eliminate boundary data and solve sparse systems. Corner triangles use origin-based Duffy quadrature48/96. Linked equations: Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; Poisson / Laplace equations; Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Linked references: L-corner P1 FEM: grading and separate mesh distortion — references and comparison conditions; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and comparison conditions; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and comparison conditions; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and comparison conditions; Mixed Robin: 2D analytic field and independent normal flux; L-corner singularity: harmonic field and separate smooth MMS; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann: analytic field, compatibility and mean gauge; Mixed Robin: 2D analytic field and independent normal flux; L-corner P1 FEM: grading and separate mesh distortion — references and checks; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and checks; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and checks; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and checks; Mixed Robin: 2D analytic field and independent normal flux. Scope of linked resources: Retain integrated L2/H1 errors, quadrature gaps, matched-DOF grading improvement, separate square/warp errors, minimum angle/aspect, estimated1-norm conditioning and true residuals. Linked code: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion. Linked figures: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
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
    "legacy_id": "validation-mesh-boundary",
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
      "en": "Corner singularities, curved coordinates and Neumann/Robin boundaries",
      "ja": "角特異性・曲線座標・Neumann／Robin境界"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-mesh-boundary. See the original record for evidence and limitations."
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
        "id": "validation-mesh-boundary",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "lshape-fem",
                "method_ids": [
                  "p1-fem"
                ],
                "name": {
                  "en": "L-corner P1 FEM: grading and separate mesh distortion",
                  "ja": "L字領域P1特異解：graded格子と歪みの分離"
                },
                "note": {
                  "en": "Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion.",
                  "ja": "再入隅の調和特異解を真の2D P1で解き、同じ未知数の一様/graded格子と、独立した滑らかな正方形の歪みを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "annular-viscous-mms",
                "method_ids": [
                  "q1-fem"
                ],
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS"
                },
                "note": {
                  "en": "Actually solve variable-viscosity stress divergence on an annulus; check velocity, strain, physical traction and work.",
                  "ja": "軸を除く円環で可変粘性の応力発散方程式を実際に解き、速度・歪み・境界tractionと仕事を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "poisson-neumann",
                "method_ids": [
                  "centered-difference",
                  "cg"
                ],
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge",
                  "ja": "純Neumannの互換条件と平均値ゲージ"
                },
                "note": {
                  "en": "Solve singular2D Poisson with compatibility/gauge and reject incompatible source.",
                  "ja": "特異な2D Poissonを互換条件と指定平均込みで解き、不適合な外力を拒否します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "poisson-robin",
                "method_ids": [
                  "centered-difference"
                ],
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux",
                  "ja": "2D混合Robinの製造解と境界流束"
                },
                "note": {
                  "en": "Assemble actual2D Neumann/Robin faces and compare the manufactured field and boundary flux.",
                  "ja": "2D PoissonのNeumann/Robin面を実際に組み、連続製造解と境界fluxを照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "lshape-fem",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 第4象限を除いた[-1,1]²、theta∈[0,3pi/2]、u=r^(2/3)sin(2theta/3)、解析Dirichlet。N8/16/32、graded map x→x max(|x|,|y|)。正方形sin(pi x)sin(pi y)を同Nのregular/warpedで別検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "annular-viscous-mms",
                "id": "variable-viscosity-vector",
                "name": {
                  "en": "Variable-viscosity vector stress boundary-value problem",
                  "ja": "可変粘性のベクトル応力境界値問題"
                },
                "note": {
                  "en": "Linear stress-divergence BVP coupling two Cartesian components. Q1 basis functions in polar coordinates use the exact curved Jacobian and include variable-mu gradients and shear. There is no pressure,incompressibility constraint or advective term. 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr.",
                  "ja": "Cartesianの2成分を結合した線形応力発散BVPです。極座標内のQ1基底と正確な曲線Jacobianを使い、可変μの勾配と剪断応力を含みます。圧力・非圧縮拘束・対流項はありません。 1≤r≤2、theta周期、mu=1+.2r²、lambda=0、両円でu=0。A(s)=(s−1)(4−s)、u=(A(1+xy),A(x²−y²)/2)。Nr8/16/32、Ntheta=2Nr。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#variable-viscosity-vector-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#variable-viscosity-vector-ja"
                }
              },
              {
                "context_problem_id": "poisson-neumann",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 単位正方形N16/32/64、セル中心の点DOF。cos(2pi x)cos(2pi y)、全壁Neumann0、平均0とN32の平均.25診断。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-robin",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 単位正方形N16/32/64、u=cos(pi x)cos(2pi y)+x+y。x壁Neumann±1、y壁alpha1,beta.5の解析Robin。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "id": "variable-viscosity-vector",
                "name": {
                  "en": "Variable-viscosity vector stress boundary-value problem",
                  "ja": "可変粘性のベクトル応力境界値問題"
                },
                "note": {
                  "en": "Linear stress-divergence BVP coupling two Cartesian components. Q1 basis functions in polar coordinates use the exact curved Jacobian and include variable-mu gradients and shear. There is no pressure,incompressibility constraint or advective term.",
                  "ja": "Cartesianの2成分を結合した線形応力発散BVPです。極座標内のQ1基底と正確な曲線Jacobianを使い、可変μの勾配と剪断応力を含みます。圧力・非圧縮拘束・対流項はありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#variable-viscosity-vector-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#variable-viscosity-vector-ja"
                }
              },
              {
                "id": "formulation-lshape-fem",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Assemble physical P1 gradients/areas, eliminate boundary data and solve sparse systems. Corner triangles use origin-based Duffy quadrature48/96.",
                  "ja": "面積と物理勾配からP1剛性を組み、境界を消去して疎直接法で解きます。隅要素は原点をDuffy写像の頂点に移し、Gauss48/96を比較。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=en#lshape-fem-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=ja#lshape-fem-ja-algorithm"
                }
              },
              {
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "id": "formulation-annular-viscous-mms",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Mapped polar Q1 with two Cartesian velocity components;4×4 Gauss integration of2mu epsilon uses exact r dr dtheta metric, followed by a block sparse solve. Circular traction uses r dtheta and outward normals.",
                  "ja": "polarのmapped Q1にCartesian速度2成分を置き、r dr dthetaで2mu epsilonの弱形式を4×4 Gauss積分してblock疎解法。円周faceにはr dthetaと外向き法線を使う。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en#annular-viscous-mms-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja#annular-viscous-mms-ja-algorithm"
                }
              },
              {
                "id": "formulation-poisson-neumann",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Shared-face differences, weighted-mean augmented solve and compatible CG comparison; no physical RHS mean projection.",
                  "ja": "共有面差分で特異行列を組み、体積重み平均のLagrange拘束付き疎直接法とcompatible CGを照合。物理的な不適合外力の平均を勝手に引かない。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=en#poisson-neumann-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=ja#poisson-neumann-ja-algorithm"
                }
              },
              {
                "id": "formulation-poisson-robin",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Eliminate Robin trace at half-cell distance, using the same outward-gradient face weights in the discrete PDE and budget.",
                  "ja": "半セル距離を用いてRobin境界値を消去し、外向きgradientの面積積分を離散式と同じ重みで評価。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=en#poisson-robin-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=ja#poisson-robin-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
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
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=ja"
                }
              },
              {
                "id": "annular-viscous-mms",
                "image": {
                  "caption": {
                    "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                    "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
                  },
                  "height": 624,
                  "sha256": "0943e0abeb936550b0b89e6d3d8b792226626a4a4e25fa9566d2228f0ea7bfcd",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=ja"
                }
              },
              {
                "id": "poisson-neumann",
                "image": {
                  "caption": {
                    "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                    "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
                  },
                  "height": 624,
                  "sha256": "3b86e5b5ce513745f61f18ef155f3b4a1fee902cef02106516f1ca8aa4e7aebc",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge",
                  "ja": "純Neumannの互換条件と平均値ゲージ"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=ja"
                }
              },
              {
                "id": "poisson-robin",
                "image": {
                  "caption": {
                    "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                    "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
                  },
                  "height": 624,
                  "sha256": "d494bf03a58a591abda50c502b49da900e0066bdb19f64411560f41bd886d10b",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux",
                  "ja": "2D混合Robinの製造解と境界流束"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=ja"
                }
              },
              {
                "id": "lshape-fem",
                "image": {
                  "caption": {
                    "en": "L-corner P1 FEM: grading and separate mesh distortion: saved validation figure for this execution.",
                    "ja": "L字領域P1特異解：graded格子と歪みの分離：この実行例の保存済み検証図。"
                  },
                  "height": 1170,
                  "kind": "case-validation",
                  "sha256": "4ba5c9954fea288c712fcf996e80b0d1a71ed89b627389487540bfedeaeee89a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png",
                  "width": 1800
                },
                "name": {
                  "en": "L-corner P1 FEM: grading and separate mesh distortion",
                  "ja": "L字領域P1特異解：graded格子と歪みの分離"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "lshape-fem",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png"
                }
              },
              {
                "id": "annular-viscous-mms",
                "image": {
                  "caption": {
                    "en": "Annular variable-viscosity vector PDE MMS: saved validation figure for this execution.",
                    "ja": "環状領域の可変粘性・真2DベクトルMMS：この実行例の保存済み検証図。"
                  },
                  "height": 1170,
                  "kind": "case-validation",
                  "sha256": "97721e553477917db10427c66a808671bab2ceeff3453f611bd9c01fdd1745bb",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png",
                  "width": 1800
                },
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "annular-viscous-mms",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png"
                }
              },
              {
                "id": "poisson-neumann",
                "image": {
                  "caption": {
                    "en": "Pure Neumann compatibility and mean gauge: saved validation figure for this execution.",
                    "ja": "純Neumannの互換条件と平均値ゲージ：この実行例の保存済み検証図。"
                  },
                  "height": 1170,
                  "kind": "case-validation",
                  "sha256": "ab54df460dfcd7f3d4490154ed981f95e6c534405a8fbeaf79bc7030875c7412",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png",
                  "width": 1800
                },
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge",
                  "ja": "純Neumannの互換条件と平均値ゲージ"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "poisson-neumann",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png"
                }
              },
              {
                "id": "poisson-robin",
                "image": {
                  "caption": {
                    "en": "2D mixed Robin MMS and boundary flux: saved validation figure for this execution.",
                    "ja": "2D混合Robinの製造解と境界流束：この実行例の保存済み検証図。"
                  },
                  "height": 1170,
                  "kind": "case-validation",
                  "sha256": "74ff75f2f29fa9ebb1fdac5f682d9ec25abb45d1599edb0ae7e917d0f2b3b63b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png",
                  "width": 1800
                },
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux",
                  "ja": "2D混合Robinの製造解と境界流束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "poisson-robin",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "lshape-fem",
                "id": "p1-fem",
                "name": {
                  "en": "Continuous P1 Galerkin FEM",
                  "ja": "連続P1 Galerkin有限要素法"
                },
                "note": {
                  "en": "Assemble physical P1 gradients/areas, eliminate boundary data and solve sparse systems. Corner triangles use origin-based Duffy quadrature48/96.",
                  "ja": "面積と物理勾配からP1剛性を組み、境界を消去して疎直接法で解きます。隅要素は原点をDuffy写像の頂点に移し、Gauss48/96を比較。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja"
                }
              },
              {
                "context_problem_id": "annular-viscous-mms",
                "id": "q1-fem",
                "name": {
                  "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
                  "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
                },
                "note": {
                  "en": "Mapped polar Q1 with two Cartesian velocity components;4×4 Gauss integration of2mu epsilon uses exact r dr dtheta metric, followed by a block sparse solve. Circular traction uses r dtheta and outward normals.",
                  "ja": "polarのmapped Q1にCartesian速度2成分を置き、r dr dthetaで2mu epsilonの弱形式を4×4 Gauss積分してblock疎解法。円周faceにはr dthetaと外向き法線を使う。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-neumann",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Shared-face differences, weighted-mean augmented solve and compatible CG comparison; no physical RHS mean projection.",
                  "ja": "共有面差分で特異行列を組み、体積重み平均のLagrange拘束付き疎直接法とcompatible CGを照合。物理的な不適合外力の平均を勝手に引かない。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-neumann",
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "note": {
                  "en": "Shared-face differences, weighted-mean augmented solve and compatible CG comparison; no physical RHS mean projection.",
                  "ja": "共有面差分で特異行列を組み、体積重み平均のLagrange拘束付き疎直接法とcompatible CGを照合。物理的な不適合外力の平均を勝手に引かない。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-robin",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Eliminate Robin trace at half-cell distance, using the same outward-gradient face weights in the discrete PDE and budget.",
                  "ja": "半セル距離を用いてRobin境界値を消去し、外向きgradientの面積積分を離散式と同じ重みで評価。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "id": "p1-fem",
                "name": {
                  "en": "Continuous P1 Galerkin FEM",
                  "ja": "連続P1 Galerkin有限要素法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja"
                }
              },
              {
                "id": "q1-fem",
                "name": {
                  "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
                  "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja"
                }
              },
              {
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-lshape-fem",
                "name": {
                  "en": "L-corner P1 FEM: grading and separate mesh distortion — references and comparison conditions",
                  "ja": "L字領域P1特異解：graded格子と歪みの分離：参照・比較条件"
                },
                "note": {
                  "en": "Retain integrated L2/H1 errors, quadrature gaps, matched-DOF grading improvement, separate square/warp errors, minimum angle/aspect, estimated1-norm conditioning and true residuals.",
                  "ja": "L2/H1積分誤差・求積差、一様/gradedの同DOF改善、別のsquare/warped系列、最小角・aspect・1ノルム条件数推定・真の線形残差を保存。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lshape-fem/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "lshape-fem",
                "id": "lshape-fem",
                "name": {
                  "en": "L-corner singularity: harmonic field and separate smooth MMS",
                  "ja": "L字角の特異解：調和場と別の滑らかな製造解"
                },
                "note": {
                  "en": "Analytic reference L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion. No smooth-square L2 order is imposed on the singular field. Fixed a-priori grading is not an AMR engine. Conditioning is estimated; arbitrary distortion is not certified.",
                  "ja": "解析解 第4象限を除いた[-1,1]²、theta∈[0,3pi/2]、u=r^(2/3)sin(2theta/3)、解析Dirichlet。N8/16/32、graded map x→x max(|x|,|y|)。正方形sin(pi x)sin(pi y)を同Nのregular/warpedで別検査。角の解析解と勾配を要素求積し、一様格子と事前graded格子を同じ自由度で比べます。別の単位正方形でsin(πx)sin(πy)をregular/warped格子へ置き、特異性と歪みを分けます。 特異解に正方形のL2二次を要求しません。固定の事前graded写像でありAMRソフトではありません。条件数は推定で、任意歪みへの保証はしません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lshape-fem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lshape-fem-ja"
                }
              },
              {
                "id": "problem-annular-viscous-mms",
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS — references and comparison conditions",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS：参照・比較条件"
                },
                "note": {
                  "en": "Qualify the derived force by separate Cartesian stress differentiation. Measure velocity/strain/traction refinement, reactions versus volume-force/physical traction budgets, and viscous dissipation versus force work. Also check the independently integrated body force (756pi/5,0).",
                  "ja": "独自解析外力を別のCartesian応力差分で資格確認。L2速度/歪み/traction細分化、反力/体積外力と物理tractionの収支、粘性散逸と外力仕事を別々に測定。 体積外力の解析積分(756pi/5,0)も別に照合。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "annular-viscous-mms",
                "id": "annular-viscous-mms",
                "name": {
                  "en": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
                  "ja": "環状粘性ベクトルMMS：独立応力微分で外力を確認"
                },
                "note": {
                  "en": "Manufactured solution 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0). A linear vector viscous BVP, without divergence-free constraint, pressure or nonlinear Navier–Stokes. r>0 only; no axis stencil certification.",
                  "ja": "製造解 1≤r≤2、theta周期、mu=1+.2r²、lambda=0、両円でu=0。A(s)=(s−1)(4−s)、u=(A(1+xy),A(x²−y²)/2)。Nr8/16/32、Ntheta=2Nr。s=x²+y²、A=(s−1)(4−s)のCartesianベクトル場から応力と外力を解析的に導き、別のCartesian差分応力微分で確認します。体積外力の独立積分(756π/5,0)も照合します。 線形vector粘性BVPです。divfree拘束・圧力・非線形Navier–Stokesは含めません。原点なしのr>0であり、軸stencil検証ではありません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-annular-viscous-mms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-annular-viscous-mms-ja"
                }
              },
              {
                "id": "problem-poisson-neumann",
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge — references and comparison conditions",
                  "ja": "純Neumannの互換条件と平均値ゲージ：参照・比較条件"
                },
                "note": {
                  "en": "Retain L2 refinement, nullspace/gauge/CG gap, source+1 rejection and boundary/source budget.",
                  "ja": "L2細分化、零空間、平均、CG差、source+1拒否、境界流束/体積源の収支を保存。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-neumann",
                "id": "poisson-neumann",
                "name": {
                  "en": "Pure Neumann: analytic field, compatibility and mean gauge",
                  "ja": "純Neumann：解析場・互換条件・平均値ゲージ"
                },
                "note": {
                  "en": "Manufactured solution Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away. A different linear solver of the same matrix is not an independent PDE discretization; no general boundary/MG claim.",
                  "ja": "製造解 単位正方形N16/32/64、セル中心の点DOF。cos(2pi x)cos(2pi y)、全壁Neumann0、平均0とN32の平均.25診断。u=cos(2πx)cos(2πy)、f=8π²u、外向き法線流束0を点DOFで比較します。平均0と平均.25を分け、source+1の物理的不適合を投影で隠さず拒否します。 同じ半離散系の別線形解法は独立PDE参照ではありません。既存Dirichlet MGの成功や2D任意境界へ一般化しません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-neumann-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-neumann-ja"
                }
              },
              {
                "id": "problem-poisson-robin",
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux — references and comparison conditions",
                  "ja": "2D混合Robinの製造解と境界流束：参照・比較条件"
                },
                "note": {
                  "en": "Save2D solution/errors, true residuals, Robin relation and analytic normal-flux errors, three-grid refinement and integral budget.",
                  "ja": "2D解/誤差、真の残差、Robin関係残差と解析法線flux誤差、3格子細分化と積分収支を保存。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-robin",
                "id": "poisson-robin",
                "name": {
                  "en": "Mixed Robin: 2D analytic field and independent normal flux",
                  "ja": "混合Robin：2次元解析場と独立な法線流束"
                },
                "note": {
                  "en": "Manufactured solution Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error. The unique Robin problem has no additional mean gauge. Algebraic boundary satisfaction differs from physical flux accuracy.",
                  "ja": "製造解 単位正方形N16/32/64、u=cos(pi x)cos(2pi y)+x+y。x壁Neumann±1、y壁alpha1,beta.5の解析Robin。f=5π²cos(πx)cos(2πy)を使い、x壁は外向きNeumann±1、y壁はαu+β∂nu=gの解析値です。境界条件の代数残差と、解析的な物理法線流束の誤差を別々に測ります。 Robin問題は一意なので平均ゲージを重ねません。境界条件の代数残差と物理flux精度を区別します。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-robin-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-robin-ja"
                }
              },
              {
                "id": "lshape-fem",
                "name": {
                  "en": "L-corner singularity: harmonic field and separate smooth MMS",
                  "ja": "L字角の特異解：調和場と別の滑らかな製造解"
                },
                "note": {
                  "en": "Analytic reference L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion.",
                  "ja": "解析解 第4象限を除いた[-1,1]²、theta∈[0,3pi/2]、u=r^(2/3)sin(2theta/3)、解析Dirichlet。N8/16/32、graded map x→x max(|x|,|y|)。正方形sin(pi x)sin(pi y)を同Nのregular/warpedで別検査。角の解析解と勾配を要素求積し、一様格子と事前graded格子を同じ自由度で比べます。別の単位正方形でsin(πx)sin(πy)をregular/warped格子へ置き、特異性と歪みを分けます。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lshape-fem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lshape-fem-ja"
                }
              },
              {
                "id": "annular-viscous-mms",
                "name": {
                  "en": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
                  "ja": "環状粘性ベクトルMMS：独立応力微分で外力を確認"
                },
                "note": {
                  "en": "Manufactured solution 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0).",
                  "ja": "製造解 1≤r≤2、theta周期、mu=1+.2r²、lambda=0、両円でu=0。A(s)=(s−1)(4−s)、u=(A(1+xy),A(x²−y²)/2)。Nr8/16/32、Ntheta=2Nr。s=x²+y²、A=(s−1)(4−s)のCartesianベクトル場から応力と外力を解析的に導き、別のCartesian差分応力微分で確認します。体積外力の独立積分(756π/5,0)も照合します。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-annular-viscous-mms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-annular-viscous-mms-ja"
                }
              },
              {
                "id": "poisson-neumann",
                "name": {
                  "en": "Pure Neumann: analytic field, compatibility and mean gauge",
                  "ja": "純Neumann：解析場・互換条件・平均値ゲージ"
                },
                "note": {
                  "en": "Manufactured solution Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away.",
                  "ja": "製造解 単位正方形N16/32/64、セル中心の点DOF。cos(2pi x)cos(2pi y)、全壁Neumann0、平均0とN32の平均.25診断。u=cos(2πx)cos(2πy)、f=8π²u、外向き法線流束0を点DOFで比較します。平均0と平均.25を分け、source+1の物理的不適合を投影で隠さず拒否します。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-neumann-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-neumann-ja"
                }
              },
              {
                "id": "poisson-robin",
                "name": {
                  "en": "Mixed Robin: 2D analytic field and independent normal flux",
                  "ja": "混合Robin：2次元解析場と独立な法線流束"
                },
                "note": {
                  "en": "Manufactured solution Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error.",
                  "ja": "製造解 単位正方形N16/32/64、u=cos(pi x)cos(2pi y)+x+y。x壁Neumann±1、y壁alpha1,beta.5の解析Robin。f=5π²cos(πx)cos(2πy)を使い、x壁は外向きNeumann±1、y壁はαu+β∂nu=gの解析値です。境界条件の代数残差と、解析的な物理法線流束の誤差を別々に測ります。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-robin-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-robin-ja"
                }
              },
              {
                "id": "validation-lshape-fem",
                "name": {
                  "en": "L-corner P1 FEM: grading and separate mesh distortion — references and checks",
                  "ja": "L字領域P1特異解：graded格子と歪みの分離：参照・検証"
                },
                "note": {
                  "en": "Retain integrated L2/H1 errors, quadrature gaps, matched-DOF grading improvement, separate square/warp errors, minimum angle/aspect, estimated1-norm conditioning and true residuals.",
                  "ja": "L2/H1積分誤差・求積差、一様/gradedの同DOF改善、別のsquare/warped系列、最小角・aspect・1ノルム条件数推定・真の線形残差を保存。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=en#lshape-fem-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=ja#lshape-fem-ja-validation"
                }
              },
              {
                "context_execution_id": "lshape-fem",
                "id": "lshape-fem",
                "name": {
                  "en": "L-corner singularity: harmonic field and separate smooth MMS",
                  "ja": "L字角の特異解：調和場と別の滑らかな製造解"
                },
                "note": {
                  "en": "Analytic reference L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Integrate the analytic corner field and gradient over elements, comparing uniform and a-priori graded meshes at matched DOFs. A separate unit-square sine MMS on regular/warped meshes separates singularity from distortion. No smooth-square L2 order is imposed on the singular field. Fixed a-priori grading is not an AMR engine. Conditioning is estimated; arbitrary distortion is not certified.",
                  "ja": "解析解 第4象限を除いた[-1,1]²、theta∈[0,3pi/2]、u=r^(2/3)sin(2theta/3)、解析Dirichlet。N8/16/32、graded map x→x max(|x|,|y|)。正方形sin(pi x)sin(pi y)を同Nのregular/warpedで別検査。角の解析解と勾配を要素求積し、一様格子と事前graded格子を同じ自由度で比べます。別の単位正方形でsin(πx)sin(πy)をregular/warped格子へ置き、特異性と歪みを分けます。 特異解に正方形のL2二次を要求しません。固定の事前graded写像でありAMRソフトではありません。条件数は推定で、任意歪みへの保証はしません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lshape-fem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lshape-fem-ja"
                }
              },
              {
                "id": "validation-annular-viscous-mms",
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS — references and checks",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS：参照・検証"
                },
                "note": {
                  "en": "Qualify the derived force by separate Cartesian stress differentiation. Measure velocity/strain/traction refinement, reactions versus volume-force/physical traction budgets, and viscous dissipation versus force work. Also check the independently integrated body force (756pi/5,0).",
                  "ja": "独自解析外力を別のCartesian応力差分で資格確認。L2速度/歪み/traction細分化、反力/体積外力と物理tractionの収支、粘性散逸と外力仕事を別々に測定。 体積外力の解析積分(756pi/5,0)も別に照合。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en#annular-viscous-mms-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja#annular-viscous-mms-ja-validation"
                }
              },
              {
                "context_execution_id": "annular-viscous-mms",
                "id": "annular-viscous-mms",
                "name": {
                  "en": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
                  "ja": "環状粘性ベクトルMMS：独立応力微分で外力を確認"
                },
                "note": {
                  "en": "Manufactured solution 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0). A linear vector viscous BVP, without divergence-free constraint, pressure or nonlinear Navier–Stokes. r>0 only; no axis stencil certification.",
                  "ja": "製造解 1≤r≤2、theta周期、mu=1+.2r²、lambda=0、両円でu=0。A(s)=(s−1)(4−s)、u=(A(1+xy),A(x²−y²)/2)。Nr8/16/32、Ntheta=2Nr。s=x²+y²、A=(s−1)(4−s)のCartesianベクトル場から応力と外力を解析的に導き、別のCartesian差分応力微分で確認します。体積外力の独立積分(756π/5,0)も照合します。 線形vector粘性BVPです。divfree拘束・圧力・非線形Navier–Stokesは含めません。原点なしのr>0であり、軸stencil検証ではありません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-annular-viscous-mms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-annular-viscous-mms-ja"
                }
              },
              {
                "id": "validation-poisson-neumann",
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge — references and checks",
                  "ja": "純Neumannの互換条件と平均値ゲージ：参照・検証"
                },
                "note": {
                  "en": "Retain L2 refinement, nullspace/gauge/CG gap, source+1 rejection and boundary/source budget.",
                  "ja": "L2細分化、零空間、平均、CG差、source+1拒否、境界流束/体積源の収支を保存。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=en#poisson-neumann-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=ja#poisson-neumann-ja-validation"
                }
              },
              {
                "context_execution_id": "poisson-neumann",
                "id": "poisson-neumann",
                "name": {
                  "en": "Pure Neumann: analytic field, compatibility and mean gauge",
                  "ja": "純Neumann：解析場・互換条件・平均値ゲージ"
                },
                "note": {
                  "en": "Manufactured solution Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away. A different linear solver of the same matrix is not an independent PDE discretization; no general boundary/MG claim.",
                  "ja": "製造解 単位正方形N16/32/64、セル中心の点DOF。cos(2pi x)cos(2pi y)、全壁Neumann0、平均0とN32の平均.25診断。u=cos(2πx)cos(2πy)、f=8π²u、外向き法線流束0を点DOFで比較します。平均0と平均.25を分け、source+1の物理的不適合を投影で隠さず拒否します。 同じ半離散系の別線形解法は独立PDE参照ではありません。既存Dirichlet MGの成功や2D任意境界へ一般化しません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-neumann-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-neumann-ja"
                }
              },
              {
                "id": "validation-poisson-robin",
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux — references and checks",
                  "ja": "2D混合Robinの製造解と境界流束：参照・検証"
                },
                "note": {
                  "en": "Save2D solution/errors, true residuals, Robin relation and analytic normal-flux errors, three-grid refinement and integral budget.",
                  "ja": "2D解/誤差、真の残差、Robin関係残差と解析法線flux誤差、3格子細分化と積分収支を保存。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=en#poisson-robin-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=ja#poisson-robin-ja-validation"
                }
              },
              {
                "context_execution_id": "poisson-robin",
                "id": "poisson-robin",
                "name": {
                  "en": "Mixed Robin: 2D analytic field and independent normal flux",
                  "ja": "混合Robin：2次元解析場と独立な法線流束"
                },
                "note": {
                  "en": "Manufactured solution Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error. The unique Robin problem has no additional mean gauge. Algebraic boundary satisfaction differs from physical flux accuracy.",
                  "ja": "製造解 単位正方形N16/32/64、u=cos(pi x)cos(2pi y)+x+y。x壁Neumann±1、y壁alpha1,beta.5の解析Robin。f=5π²cos(πx)cos(2πy)を使い、x壁は外向きNeumann±1、y壁はαu+β∂nu=gの解析値です。境界条件の代数残差と、解析的な物理法線流束の誤差を別々に測ります。 Robin問題は一意なので平均ゲージを重ねません。境界条件の代数残差と物理flux精度を区別します。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-robin-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-robin-ja"
                }
              }
            ]
          },
          "id": "validation-mesh-boundary",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Actually solve singular L-corner P1 FEM, annular variable-viscosity vector Q1 PDE, pure-Neumann compatibility/mean-gauge and mixed-Robin manufactured problems.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 L字特異解のP1 FEM、環状領域の可変粘性ベクトルQ1 PDE、純Neumannの互換条件・平均ゲージ、混合Robinの製造解を実際に解きます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mesh-boundary/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mesh-boundary/"
        },
        "title": {
          "en": "Corner singularities, curved coordinates and Neumann/Robin boundaries",
          "ja": "角特異性・曲線座標・Neumann／Robin境界"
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
        "pointer": "/chapters/validation-mesh-boundary",
        "record_sha256": "8cb818ad1677e9a1cd3e55492791c4f833336e3dd2b5a0459eeae6d0b2dc76b1",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mesh-boundary/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mesh-boundary/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Corner singularities, curved coordinates and Neumann/Robin boundaries\". Linked methods: Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients; Centered spatial difference; Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients. Scope of linked resources: Assemble physical P1 gradients/areas, eliminate boundary data and solve sparse systems. Corner triangles use origin-based Duffy quadrature48/96. Linked equations: Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; Poisson / Laplace equations; Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Linked references: L-corner P1 FEM: grading and separate mesh distortion — references and comparison conditions; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and comparison conditions; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and comparison conditions; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and comparison conditions; Mixed Robin: 2D analytic field and independent normal flux; L-corner singularity: harmonic field and separate smooth MMS; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann: analytic field, compatibility and mean gauge; Mixed Robin: 2D analytic field and independent normal flux; L-corner P1 FEM: grading and separate mesh distortion — references and checks; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and checks; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and checks; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and checks; Mixed Robin: 2D analytic field and independent normal flux. Scope of linked resources: Retain integrated L2/H1 errors, quadrature gaps, matched-DOF grading improvement, separate square/warp errors, minimum angle/aspect, estimated1-norm conditioning and true residuals. Linked code: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion. Linked figures: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Corner singularities, curved coordinates and Neumann/Robin boundaries",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mesh-boundary"
    },
    "coverage": "Resource metadata for chapter validation-mesh-boundary. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_mesh_boundary.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-mesh-boundary-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Corner singularities, curved coordinates and Neumann/Robin boundaries\". Linked methods: Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients; Centered spatial difference; Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients. Scope of linked resources: Assemble physical P1 gradients/areas, eliminate boundary data and solve sparse systems. Corner triangles use origin-based Duffy quadrature48/96. Linked equations: Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; Poisson / Laplace equations; Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Linked references: L-corner P1 FEM: grading and separate mesh distortion — references and comparison conditions; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and comparison conditions; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and comparison conditions; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and comparison conditions; Mixed Robin: 2D analytic field and independent normal flux; L-corner singularity: harmonic field and separate smooth MMS; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann: analytic field, compatibility and mean gauge; Mixed Robin: 2D analytic field and independent normal flux; L-corner P1 FEM: grading and separate mesh distortion — references and checks; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and checks; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and checks; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and checks; Mixed Robin: 2D analytic field and independent normal flux. Scope of linked resources: Retain integrated L2/H1 errors, quadrature gaps, matched-DOF grading improvement, separate square/warp errors, minimum angle/aspect, estimated1-norm conditioning and true residuals. Linked code: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion. Linked figures: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-mesh-boundary",
          "角特異性・曲線座標・Neumann／Robin境界",
          "Corner singularities, curved coordinates and Neumann/Robin boundaries",
          "nma-chapter-validation-mesh-boundary"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Corner singularities, curved coordinates and Neumann/Robin boundaries",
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
  "id": "nma-chapter-validation-mesh-boundary",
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
    "validation-mesh-boundary",
    "角特異性・曲線座標・Neumann／Robin境界",
    "Corner singularities, curved coordinates and Neumann/Robin boundaries",
    "nma-chapter-validation-mesh-boundary"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Corner singularities, curved coordinates and Neumann/Robin boundaries",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mesh-boundary",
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

# Corner singularities, curved coordinates and Neumann/Robin boundaries

NaN metadata entry for the chapter "Corner singularities, curved coordinates and Neumann/Robin boundaries". Linked methods: Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients; Centered spatial difference; Continuous P1 Galerkin FEM; Q1 FEM for scalar diffusion and mapped vector BVPs; Centered spatial difference; Conjugate gradients. Scope of linked resources: Assemble physical P1 gradients/areas, eliminate boundary data and solve sparse systems. Corner triangles use origin-based Duffy quadrature48/96. Linked equations: Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; Poisson / Laplace equations; Poisson / Laplace equations; Variable-viscosity vector stress boundary-value problem; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. L-shaped[-1,1]² minus quadrantIV, theta0..3pi/2, analytic Dirichlet harmonic corner field. N8/16/32, fixed map x→x max(|x|,|y|). Separate unit-square sine MMS uses regular/warped grids. Linked references: L-corner P1 FEM: grading and separate mesh distortion — references and comparison conditions; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and comparison conditions; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and comparison conditions; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and comparison conditions; Mixed Robin: 2D analytic field and independent normal flux; L-corner singularity: harmonic field and separate smooth MMS; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann: analytic field, compatibility and mean gauge; Mixed Robin: 2D analytic field and independent normal flux; L-corner P1 FEM: grading and separate mesh distortion — references and checks; L-corner singularity: harmonic field and separate smooth MMS; Annular variable-viscosity vector PDE MMS — references and checks; Annular vector-viscous MMS: force qualified by independent stress differentiation; Pure Neumann compatibility and mean gauge — references and checks; Pure Neumann: analytic field, compatibility and mean gauge; 2D mixed Robin MMS and boundary flux — references and checks; Mixed Robin: 2D analytic field and independent normal flux. Scope of linked resources: Retain integrated L2/H1 errors, quadrature gaps, matched-DOF grading improvement, separate square/warp errors, minimum angle/aspect, estimated1-norm conditioning and true residuals. Linked code: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion. Linked figures: L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; L-corner P1 FEM: grading and separate mesh distortion; Annular variable-viscosity vector PDE MMS; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-mesh-boundary
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-mesh-boundary
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

角特異性・曲線座標・Neumann／Robin境界



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
