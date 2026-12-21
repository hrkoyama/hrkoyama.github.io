---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Particles, electrostatics, kinetic and radiative transport\". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog; DSMC and kinetic transport; Radiation transport and moment methods; Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Electrostatic Vlasov–Poisson equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. The link is the electrostatic Poisson/Laplace field. This is neutral periodic Coulomb Ewald/PME, not an interchange of gravitational masses, signs or boundaries. Linked references: Neutral periodic charges: Ewald and smooth PME — references and comparison conditions; 2D logarithmic FMM with M2M, M2L and L2L — references and comparison conditions; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and comparison conditions; Discrete-ordinate radiation transport through an absorbing slab — references and comparison conditions; Neutral-cell Ewald sums and an independent theta integral — references and checks; Mesh/order convergence of B-spline smooth PME — references and checks; 2D logarithmic FMM with M2M, M2L and L2L — references and checks; Cold-plasma oscillation with electrostatic CIC PIC — references and checks; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and checks; Discrete-ordinate radiation transport through an absorbing slab — references and checks. Scope of linked resources: Check converged Ewald sums for identical neutral periodic charges/conventions, force finite differences and cutoff/mesh refinement. Boundaries and interactions differ from isolated gravitational direct sums. The companion compares energy and every force for the same neutral eight-charge cubic tin-foil cell against a separately implemented theta integral and its own refinement. SPME uses B-spline energy gradients; original Lagrange PME and exact momentum conservation are not claimed. Linked code: Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Linked figures: Neutral periodic charges: Ewald and smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab; Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-particles",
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
      "en": "Particles, electrostatics, kinetic and radiative transport",
      "ja": "粒子・静電場・運動論・輻射輸送"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-particles. See the original record for evidence and limitations."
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
        "id": "validation-particles",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "ewald",
                "method_ids": [
                  "ewald"
                ],
                "name": {
                  "en": "Neutral-cell Ewald sums and an independent theta integral",
                  "ja": "中性周期セルのEwald和と独立theta積分"
                },
                "note": {
                  "en": "Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs.",
                  "ja": "3次元周期Coulomb相互作用の実空間和・逆空間和・自己項を実装し、分割パラメータと打切りを変えて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "spme",
                "method_ids": [
                  "pme",
                  "spme"
                ],
                "name": {
                  "en": "Mesh/order convergence of B-spline smooth PME",
                  "ja": "Bスプラインsmooth PMEの格子・次数収束"
                },
                "note": {
                  "en": "A small smooth-PME example assigns charge with B-splines and evaluates the Ewald reciprocal contribution by FFT.",
                  "ja": "電荷をBスプラインで格子へ割り当て、FFTでEwald逆空間項を評価するsmooth PME（SPME）の小規模例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ewald-convergence",
                "method_ids": [
                  "ewald"
                ],
                "name": {
                  "en": "Ewald: asymmetric-cell energies and forces versus independent theta integration",
                  "ja": "Ewald：非対称周期セルのエネルギー・力と独立theta積分"
                },
                "note": {
                  "en": "Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation.",
                  "ja": "中性8電荷の全エネルギーと24力成分を、別実装のGaussian/theta積分と比較。分割・実空間・逆空間の打切り、保存則と不変性を分けて測定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "spme-convergence",
                "method_ids": [
                  "pme",
                  "spme"
                ],
                "name": {
                  "en": "SPME: mesh, interpolation order, mesh phase and conservation",
                  "ja": "SPME：格子・補間次数・格子位相と保存則"
                },
                "note": {
                  "en": "Compare B-spline SPME with the same independent theta reference; measure mesh/order/phase effects, charge partition, energy gradients and net force.",
                  "ja": "BスプラインSPMEを同じ独立theta参照へ照合し、格子・次数・位相への依存、電荷の保持、エネルギー勾配と合力を測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fmm",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "2D logarithmic FMM with M2M, M2L and L2L",
                  "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
                },
                "note": {
                  "en": "Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums.",
                  "ja": "自由空間の対数ポテンシャルを一様四分木の多重極・局所展開で評価し、直接和と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fmm-convergence",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "FMM: direct and analytic references, order and tree depth",
                  "ja": "FMM：直接和・解析配置と展開次数・木の深さ"
                },
                "note": {
                  "en": "Compare a 96-particle 2D logarithmic kernel with independent all-pairs sums; measure order/depth, rotation/translation and approximate net-force errors.",
                  "ja": "96粒子の2次元対数核を別の全対直接和と照合し、展開次数・木の深さ、回転・平行移動、合力の近似誤差を測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pic",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC",
                  "ja": "CIC静電PICの冷たいプラズマ振動"
                },
                "note": {
                  "en": "Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.",
                  "ja": "1次元周期セルの電子をCICで格子と結び、Poisson方程式と粒子運動を自洽に進めます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pic-conservation",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "PIC: mesh/time convergence, invariants and particle noise",
                  "ja": "PIC：格子・時間収束、保存量と粒子雑音"
                },
                "note": {
                  "en": "Separate quiet-start refinement of a cold 1D periodic plasma from independent-seed initial particle noise; record charge, momentum, Gauss diagnostics and energy error.",
                  "ja": "冷たい1次元周期プラズマのquiet-start収束と、独立seedでの初期粒子雑音を分け、電荷・運動量・Gauss則・エネルギー誤差を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pic-independent-spatial",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.",
                  "ja": "ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
                },
                "note": {
                  "en": "Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
                  "ja": "等質なMaxwell分子のランダム二体衝突で、保存則と平衡分布への緩和を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-statistics",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
                  "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
                },
                "note": {
                  "en": "Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.",
                  "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "radiation-transport",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab",
                  "ja": "純吸収平板の離散座標輻射輸送"
                },
                "note": {
                  "en": "Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.",
                  "ja": "純吸収の定常輻射輸送を角度と空間で離散化し、Beer–Lambert解と積分された出射フラックスで検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "radiation-convergence",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Radiation transport: space/angle convergence and photon statistics",
                  "ja": "輻射輸送：空間・角度収束と光子統計"
                },
                "note": {
                  "en": "Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.",
                  "ja": "純吸収平板で特性解・独立適応求積・光子生存率を比較し、離散収支と標本誤差・区間被覆を別々に測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "neutral-periodic-charges",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. The link is the electrostatic Poisson/Laplace field. This is neutral periodic Coulomb Ewald/PME, not an interchange of gravitational masses, signs or boundaries.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 リンクは静電Poisson/Laplace場です。中性周期Coulomb電荷のEwald/PME問題であり、重力の質量・符号・境界を流用しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "logarithmic-particles",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A particle sum with the logarithmic Green kernel of 2D Poisson/Laplace, distinct from softened 3D 1/r gravity.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 2次元Poisson/Laplaceの対数Green核を用いる粒子和です。3次元軟化重力1/rモデルとは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "cold-plasma-pic",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Poisson identifies the self-consistent electrostatic field; the registry does not list the complete coupled particle-motion/CIC PIC system.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 Poissonへのリンクは自己無撞着な静電場の部分です。粒子の運動・CIC補間を結合したPIC全体の式が一覧に揃っているわけではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "cold-plasma-pic",
                "id": "vlasov-poisson",
                "name": {
                  "en": "Electrostatic Vlasov–Poisson equations",
                  "ja": "静電Vlasov–Poisson方程式"
                },
                "note": {
                  "en": "1D1V electrons and fixed neutralizing background. Separate weighted full-f particle,mesh and time approximations from the linear-reference scope. Poisson identifies the self-consistent electrostatic field; the registry does not list the complete coupled particle-motion/CIC PIC system.",
                  "ja": "1D1V電子と固定中性化背景。重み付き全分布PICの粒子・格子・時間近似と、線形参照の範囲を分けます。 Poissonへのリンクは自己無撞着な静電場の部分です。粒子の運動・CIC補間を結合したPIC全体の式が一覧に揃っているわけではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#vlasov-poisson-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#vlasov-poisson-ja"
                }
              },
              {
                "id": "formulation-ewald",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Combine an erfc-screened image sum, Gaussian-damped reciprocal structure factors and the self correction. Differentiate each term and check all 24 force components against central energy differences.",
                  "ja": "erfcで減衰する実空間和、Gaussian係数を持つ構造因子の逆格子和、−alpha/sqrt(pi) sum(q²)を加えます。力は各項の位置微分から求め、24成分を中心エネルギー差分と比較します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald/?lang=en#ewald-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald/?lang=ja#ewald-ja-algorithm"
                }
              },
              {
                "id": "formulation-spme",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Tensor-product cardinal splines of order four or six spread the charges. Apply the nodal-spline discrete structure-factor correction and Gaussian Green function through 3D FFTs; analytically differentiate assignment weights for forces.",
                  "ja": "4次または6次のcardinal Bスプラインのテンソル積で電荷を格子化し、節点スプラインの離散構造因子補正、Gaussian Green関数、3次元FFTを組み合わせます。格子エネルギーを重みの位置微分で解析的に微分します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=en#spme-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=ja#spme-ja-algorithm"
                }
              },
              {
                "id": "formulation-fmm",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Implement leaf P2M, upward M2M, interaction-list M2L, downward L2L, local-polynomial evaluation and near-field P2P. Record translation and near-pair counts; this is not a Barnes–Hut traversal relabeled as FMM.",
                  "ja": "葉でP2M、上向きのM2M、相互作用リスト上のM2L、下向きのL2L、局所多項式の評価と近接P2Pを実装します。遠方を粒子ごとに開くBarnes–Hutへ置き換えず、移動演算回数と近接対数を記録します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=en#fmm-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=ja#fmm-ja-algorithm"
                }
              },
              {
                "id": "formulation-pic",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Combine CIC deposition and matching field gathering, a mean-zero spectral Poisson solve and velocity Verlet. Set the field Nyquist mode to zero for a real skew-adjoint spectral derivative.",
                  "ja": "CIC電荷割当てと同じ重みの場補間、ゼロ平均のスペクトルPoisson解、速度Verletを組み合わせます。実数の奇微分の規約により、電場のNyquistモードはゼロにします。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=en#pic-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=ja#pic-ja-algorithm"
                }
              },
              {
                "id": "formulation-dsmc",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Preserve pair center-of-mass velocity and relative speed, then choose the new relative direction uniformly on the sphere. Rounds count collision operations and are not calibrated physical time. For D=<vx²−(vy²+vz²)/2>, averaging a random partner multiplies the center-of-mass anisotropy by (N−2)/(2(N−1)); isotropic postcollision relative directions contribute zero expected anisotropy.",
                  "ja": "対の重心速度と相対速度の大きさを保持し、相対速度の方向を球面上で一様に選びます。roundは物理時刻ではなく衝突演算の回数です。 D=<vx²−(vy²+vz²)/2>と置くと、ランダムな相方の平均で重心の異方性が(N−2)/(2(N−1))倍になり、散乱後の相対方向の異方性期待値はゼロになるため、保存した期待減衰率が得られます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en#dsmc-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja#dsmc-ja-algorithm"
                }
              },
              {
                "id": "formulation-radiation-transport",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use positive Gauss–Legendre ordinates and first-order upstream finite-volume marching. A separate angular-error sweep uses exact exponential propagation within each constant cell.",
                  "ja": "正のGauss–Legendre離散方向と1次風上有限体積の空間行進を使います。角度誤差だけを分ける系列では、一定セル内を指数関数で正確に伝播します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=en#radiation-transport-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=ja#radiation-transport-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "neutral-periodic-charges",
                "image": {
                  "caption": {
                    "en": "Asymmetric eight-charge neutral cubic cell: saved force differences over Ewald real/reciprocal cutoffs. The same problem links to a smooth-PME mesh/B-spline-order supplement.",
                    "ja": "中性立方セルの非対称8点電荷。Ewaldの実空間・逆空間打切りに対する力の差を保存値から表示。smooth PMEの格子・Bスプライン次数比較は同じ問題の補助例へ接続。"
                  },
                  "height": 510,
                  "sha256": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/ewald.png",
                  "width": 1500
                },
                "name": {
                  "en": "Neutral periodic charges: Ewald and smooth PME",
                  "ja": "中性周期点電荷：Ewald・smooth PME"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-periodic-charges/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-periodic-charges/?lang=ja"
                }
              },
              {
                "id": "logarithmic-particles",
                "image": {
                  "caption": {
                    "en": "Stored potential/field errors for 128 fixed-seed particles with a 2D free-space log kernel: FMM orders 2/4/8/12 versus a separate all-pairs sum.",
                    "ja": "固定seedの128粒子、2次元自由空間の対数核。FMMの展開次数2/4/8/12を独立した全対直接和と比べたポテンシャル・電場誤差の保存図。"
                  },
                  "height": 510,
                  "sha256": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/fmm.png",
                  "width": 1500
                },
                "name": {
                  "en": "2D logarithmic FMM with M2M, M2L and L2L",
                  "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logarithmic-particles/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logarithmic-particles/?lang=ja"
                }
              },
              {
                "id": "cold-plasma-pic",
                "image": {
                  "caption": {
                    "en": "One-dimensional periodic cold electrons, amplitude 0.001: stored CIC electrostatic-PIC displacement versus cos(t), with separate grid and timestep error sweeps.",
                    "ja": "1次元周期・振幅0.001の冷たい電子プラズマ。CIC静電PICの変位モードとcos(t)、別々の格子・時間刻み走査の保存誤差を表示。"
                  },
                  "height": 510,
                  "sha256": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/pic.png",
                  "width": 2250
                },
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC",
                  "ja": "CIC静電PICの冷たいプラズマ振動"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=ja"
                }
              },
              {
                "id": "maxwell-collisions",
                "image": {
                  "caption": {
                    "en": "Homogeneous Maxwell-molecule collision component: stored moment errors/seed uncertainty for 512/2048/8192 particles over 16 seeds, and anisotropy per collision round, not physical time.",
                    "ja": "等質なMaxwell分子の衝突成分。512/2048/8192粒子・16seedの保存モーメント誤差・標本不確かさと、物理時刻ではない衝突roundごとの異方性緩和。"
                  },
                  "height": 510,
                  "sha256": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/dsmc.png",
                  "width": 1500
                },
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=ja"
                }
              },
              {
                "id": "absorbing-slab",
                "image": {
                  "caption": {
                    "en": "Pure-absorption slab of optical depth 0.7: stored 32–512-cell spatial errors versus Beer–Lambert and a separate 4–32-ordinate angular sweep using exact cell propagation.",
                    "ja": "光学的厚さ0.7の純吸収平板。32〜512セルのBeer–Lambert参照への空間誤差と、厳密セル内伝播を使う4〜32方向の角度誤差を分けた保存図。"
                  },
                  "height": 510,
                  "sha256": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/radiation-transport.png",
                  "width": 1500
                },
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab",
                  "ja": "純吸収平板の離散座標輻射輸送"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/absorbing-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/absorbing-slab/?lang=ja"
                }
              },
              {
                "id": "ewald",
                "image": {
                  "caption": {
                    "en": "Neutral-cell Ewald sums and an independent theta integral: saved validation figure for this execution.",
                    "ja": "中性周期セルのEwald和と独立theta積分：この実行例の保存済み検証図。"
                  },
                  "height": 510,
                  "kind": "case-validation",
                  "sha256": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/ewald.png",
                  "width": 1500
                },
                "name": {
                  "en": "Neutral-cell Ewald sums and an independent theta integral",
                  "ja": "中性周期セルのEwald和と独立theta積分"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "neutral-periodic-charges",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/ewald.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/ewald.png"
                }
              },
              {
                "id": "spme",
                "image": {
                  "caption": {
                    "en": "Mesh/order convergence of B-spline smooth PME: saved validation figure for this execution.",
                    "ja": "Bスプラインsmooth PMEの格子・次数収束：この実行例の保存済み検証図。"
                  },
                  "height": 510,
                  "kind": "case-validation",
                  "sha256": "4d8b32bf087ffffd40b23a37c8b93d914eae4155b07be837da752bea4a4f0fea",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/spme.png",
                  "width": 1500
                },
                "name": {
                  "en": "Mesh/order convergence of B-spline smooth PME",
                  "ja": "Bスプラインsmooth PMEの格子・次数収束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "neutral-periodic-charges",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/spme.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/spme.png"
                }
              },
              {
                "id": "fmm",
                "image": {
                  "caption": {
                    "en": "2D logarithmic FMM with M2M, M2L and L2L: saved validation figure for this execution.",
                    "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM：この実行例の保存済み検証図。"
                  },
                  "height": 510,
                  "kind": "case-validation",
                  "sha256": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/fmm.png",
                  "width": 1500
                },
                "name": {
                  "en": "2D logarithmic FMM with M2M, M2L and L2L",
                  "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "logarithmic-particles",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/fmm.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/fmm.png"
                }
              },
              {
                "id": "pic",
                "image": {
                  "caption": {
                    "en": "Cold-plasma oscillation with electrostatic CIC PIC: saved validation figure for this execution.",
                    "ja": "CIC静電PICの冷たいプラズマ振動：この実行例の保存済み検証図。"
                  },
                  "height": 510,
                  "kind": "case-validation",
                  "sha256": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/pic.png",
                  "width": 2250
                },
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC",
                  "ja": "CIC静電PICの冷たいプラズマ振動"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "cold-plasma-pic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/pic.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/pic.png"
                }
              },
              {
                "id": "dsmc",
                "image": {
                  "caption": {
                    "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component: saved validation figure for this execution.",
                    "ja": "等質DSMC衝突成分の保存則・Maxwell分布：この実行例の保存済み検証図。"
                  },
                  "height": 510,
                  "kind": "case-validation",
                  "sha256": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/dsmc.png",
                  "width": 1500
                },
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "maxwell-collisions",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/dsmc.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/dsmc.png"
                }
              },
              {
                "id": "radiation-transport",
                "image": {
                  "caption": {
                    "en": "Discrete-ordinate radiation transport through an absorbing slab: saved validation figure for this execution.",
                    "ja": "純吸収平板の離散座標輻射輸送：この実行例の保存済み検証図。"
                  },
                  "height": 510,
                  "kind": "case-validation",
                  "sha256": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/radiation-transport.png",
                  "width": 1500
                },
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab",
                  "ja": "純吸収平板の離散座標輻射輸送"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "absorbing-slab",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/radiation-transport.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/radiation-transport.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "neutral-periodic-charges",
                "id": "ewald",
                "name": {
                  "en": "Ewald summation",
                  "ja": "Ewald法"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=ja"
                }
              },
              {
                "context_problem_id": "neutral-periodic-charges",
                "id": "pme",
                "name": {
                  "en": "Particle mesh Ewald / PME",
                  "ja": "Particle Mesh Ewald（PME）"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=ja"
                }
              },
              {
                "context_problem_id": "neutral-periodic-charges",
                "id": "spme",
                "name": {
                  "en": "Smooth particle mesh Ewald / SPME",
                  "ja": "Smooth PME（SPME）"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=ja"
                }
              },
              {
                "context_problem_id": "logarithmic-particles",
                "id": "fmm",
                "name": {
                  "en": "Fast multipole translations",
                  "ja": "高速多重極法の移動演算"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=ja"
                }
              },
              {
                "context_problem_id": "cold-plasma-pic",
                "id": "pic",
                "name": {
                  "en": "Particle-in-cell / PIC",
                  "ja": "Particle-in-Cell（PIC）"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja"
                }
              },
              {
                "context_problem_id": "cold-plasma-pic",
                "id": "cic",
                "name": {
                  "en": "Cloud-in-cell assignment and interpolation",
                  "ja": "Cloud-in-cellの割当てと補間"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja"
                }
              },
              {
                "context_problem_id": "cold-plasma-pic",
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "context_problem_id": "maxwell-collisions",
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              },
              {
                "context_problem_id": "absorbing-slab",
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "id": "ewald",
                "name": {
                  "en": "Ewald summation",
                  "ja": "Ewald法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=ja"
                }
              },
              {
                "id": "pme",
                "name": {
                  "en": "Particle mesh Ewald / PME",
                  "ja": "Particle Mesh Ewald（PME）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=ja"
                }
              },
              {
                "id": "spme",
                "name": {
                  "en": "Smooth particle mesh Ewald / SPME",
                  "ja": "Smooth PME（SPME）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=ja"
                }
              },
              {
                "id": "fmm",
                "name": {
                  "en": "Fast multipole translations",
                  "ja": "高速多重極法の移動演算"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=ja"
                }
              },
              {
                "id": "pic",
                "name": {
                  "en": "Particle-in-cell / PIC",
                  "ja": "Particle-in-Cell（PIC）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja"
                }
              },
              {
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              },
              {
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-neutral-periodic-charges",
                "name": {
                  "en": "Neutral periodic charges: Ewald and smooth PME — references and comparison conditions",
                  "ja": "中性周期点電荷：Ewald・smooth PME：参照・比較条件"
                },
                "note": {
                  "en": "Check converged Ewald sums for identical neutral periodic charges/conventions, force finite differences and cutoff/mesh refinement. Boundaries and interactions differ from isolated gravitational direct sums. The companion compares energy and every force for the same neutral eight-charge cubic tin-foil cell against a separately implemented theta integral and its own refinement. SPME uses B-spline energy gradients; original Lagrange PME and exact momentum conservation are not claimed.",
                  "ja": "同じ中性周期電荷・規約の収束したEwald和、力の有限差分とカットオフ・格子収束を確認します。孤立重力粒子の直接和とは境界・相互作用が異なります。 追加版は同じ中性8点電荷・立方体・tin-foil規約のエネルギーと全粒子力を、別実装theta積分と参照自身の細分化に照合します。SPMEはB-splineのエネルギー勾配型であり、原Lagrange PMEや厳密運動量保存を主張しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-periodic-charges/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-periodic-charges/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-logarithmic-particles",
                "name": {
                  "en": "2D logarithmic FMM with M2M, M2L and L2L — references and comparison conditions",
                  "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM：参照・比較条件"
                },
                "note": {
                  "en": "Use direct summation with the same 2D logarithmic kernel and particles to check expansion order, hierarchical translations and force error. Do not reuse a 3D 1/r reference. The companion uses Cartesian direct sums and analytic configurations as separate references, varying expansion order and tree depth independently. It guarantees neither monotonic error with depth nor accuracy/complexity for a 3D Coulomb kernel.",
                  "ja": "同じ2次元対数核と粒子配置の直接和を数値基準に、多重極の次数・階層変換・力誤差を確認します。3次元1/r核の基準は流用しません。 追加版ではCartesian直接和と解析配置を別の基準にし、展開次数と木深さを分離します。深さに対する単調収束や3次元Coulomb核の精度・計算量を保証しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logarithmic-particles/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logarithmic-particles/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-cold-plasma-pic",
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions",
                  "ja": "CIC静電PICの冷たいプラズマ振動：参照・比較条件"
                },
                "note": {
                  "en": "Compare with linear cold-plasma displacement cos(t); check charge compatibility, Poisson residual, self force, and separate grid/timestep series. This is not an exact reference for general nonlinear PIC trajectories. The companion retains stationary background ions and separates charge, momentum and particle/field-energy diagnostics from trajectory error. Its reference is small-amplitude linear theory, supplying no evidence for thermal Landau damping or electromagnetic PIC.",
                  "ja": "小振幅の冷たいプラズマの線形変位cos(t)と比較し、電荷整合性・Poisson残差・自己力、格子系列と時間刻み系列を確認します。一般の非線形PIC軌道の厳密解という主張ではありません。 追加版は静止イオン背景のまま、電荷・運動量・粒子と場のエネルギーを軌道誤差と分けます。小振幅線形参照であり、熱的Landau減衰や電磁PICの根拠ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "cold-plasma-pic",
                "id": "pic-independent-spatial",
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
                  "ja": "有限格子の数値参照 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。 19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。 離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pic-independent-spatial-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pic-independent-spatial-ja"
                }
              },
              {
                "id": "problem-maxwell-collisions",
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and comparison conditions",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布：参照・比較条件"
                },
                "note": {
                  "en": "Check momentum/energy conservation, anisotropy relaxation and distribution moments for the homogeneous collision component. Finite-particle equilibrium is microcanonical; Maxwell/Gamma distributions are large-N standards. This does not validate an exact solution of the full spatial Boltzmann equation. The companion derives finite-particle moments on a fixed-momentum/energy sphere and compares independent projected-Gaussian samples across seeds. Collision rounds are not physical time, and the correspondence does not extend to spatial hard-sphere transport.",
                  "ja": "等質衝突成分の運動量・エネルギー保存、異方性緩和と分布モーメントを確認します。有限粒子数の平衡はmicrocanonicalで、Maxwell/Gamma分布は大粒子数極限の基準です。空間輸送を含むBoltzmann方程式全体の厳密解検証ではありません。 追加版は固定運動量・エネルギー球面の有限粒子数モーメントを導出し、独立な射影正規標本と複数seedで比較します。衝突roundは物理時間ではなく、hard-sphere空間輸送へ対応を広げません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-absorbing-slab",
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab — references and comparison conditions",
                  "ja": "純吸収平板の離散座標輻射輸送：参照・比較条件"
                },
                "note": {
                  "en": "Compare discrete ordinates with analytic directional exponential attenuation through a purely absorbing slab with specified inflow. This differs from relativistic M1 moment closure. The companion retains analytic rays and a continuum-angle reference, separating fixed-ordinate spatial error, exact-ray angular error and inflow/outflow/volume-absorption balance. It does not extend to scattering or multidimensional closures.",
                  "ja": "純吸収・指定流入の平板に対する各方向の解析的な指数減衰と離散座標解を比較します。相対論的M1モーメント閉包とは別の輻射モデルです。 追加版は解析rayと連続角度参照を保持し、固定角度の空間誤差と厳密rayの角度誤差、流入・流出・体積吸収の収支を分けます。散乱や多次元閉包へ拡張しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/absorbing-slab/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/absorbing-slab/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-ewald",
                "name": {
                  "en": "Neutral-cell Ewald sums and an independent theta integral — references and checks",
                  "ja": "中性周期セルのEwald和と独立theta積分：参照・検証"
                },
                "note": {
                  "en": "Three splitting parameters, three real cutoffs and four reciprocal cutoffs. Check the NaCl Madelung constant against a separately implemented 1D Jacobi-theta integral, storing its quadrature error estimate.",
                  "ja": "分割alphaを3点、実空間打切りを3点、逆空間打切りを4点で確認。NaClのMadelung定数は3次元和を呼ばない独立な1次元Jacobi-theta積分と照合し、求積の誤差推定も保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald/?lang=en#ewald-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald/?lang=ja#ewald-ja-validation"
                }
              },
              {
                "id": "validation-spme",
                "name": {
                  "en": "Mesh/order convergence of B-spline smooth PME — references and checks",
                  "ja": "Bスプラインsmooth PMEの格子・次数収束：参照・検証"
                },
                "note": {
                  "en": "Meshes 16³/24³/40³ and two orders are compared with directly summed Ewald reciprocal terms. Shared real/self terms are stated. Check finest-grid force derivatives by energy differences and verify assigned total charge.",
                  "ja": "16³・24³・40³格子と2つの次数で、直接Ewald逆空間和との差を記録します。Ewaldと実空間項・自己項を共有する部分も明示。最細格子の力はエネルギー差分とも比較し、全電荷の保持を確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=en#spme-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=ja#spme-ja-validation"
                }
              },
              {
                "id": "validation-fmm",
                "name": {
                  "en": "2D logarithmic FMM with M2M, M2L and L2L — references and checks",
                  "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM：参照・検証"
                },
                "note": {
                  "en": "For 128 fixed-seed particles, sweep orders 2/4/8/12 and compare every potential/field component with a separate all-pairs calculation. Also check two-source signs, permutation invariance and potential derivatives.",
                  "ja": "固定seedの128粒子で次数2・4・8・12を走査し、別の全対直接和とポテンシャル・電場の全成分を照合します。2点の符号、順序不変性、ポテンシャル微分も検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=en#fmm-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=ja#fmm-ja-validation"
                }
              },
              {
                "id": "validation-pic",
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC — references and checks",
                  "ja": "CIC静電PICの冷たいプラズマ振動：参照・検証"
                },
                "note": {
                  "en": "Separate a 32/64/128-grid sweep from timestep refinement on a 512 grid. Compare displacement amplitude with continuum linear cos(t), and check charge compatibility, potential-Poisson residual and single-particle self force.",
                  "ja": "32・64・128格子の系列と、別の512格子上の時間刻み系列を分けます。変位モードを連続線形理論のcos(t)と比較し、全電荷・Poissonポテンシャル残差・単一粒子の自己力を検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=en#pic-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=ja#pic-ja-validation"
                }
              },
              {
                "context_execution_id": "pic",
                "id": "pic-independent-spatial",
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
                  "ja": "有限格子の数値参照 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。 19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。 離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pic-independent-spatial-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pic-independent-spatial-ja"
                }
              },
              {
                "id": "validation-dsmc",
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and checks",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布：参照・検証"
                },
                "note": {
                  "en": "Use 512/2048/8192 particles and sixteen seeds to check momentum/energy, Maxwell second/fourth moments and the Gamma(3/2,1) energy CDF. Independently check the expected per-round anisotropy factor (N−2)/(2(N−1)). The finite-N component fourth moment is 3−6/(3N−1); distinguish that finite-particle offset from the across-seed sampling uncertainty.",
                  "ja": "粒子512・2048・8192、16 seedで、運動量・運動エネルギー、Maxwellの2次/4次モーメント、Gamma(3/2,1)のエネルギーCDFを比較。異方性の期待減衰率(N−2)/(2(N−1))も独立に照合します。 有限Nの成分4次モーメントは3−6/(3N−1)であり、Maxwell値3との有限N偏りとseed間の標本誤差を区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en#dsmc-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja#dsmc-ja-validation"
                }
              },
              {
                "id": "validation-radiation-transport",
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab — references and checks",
                  "ja": "純吸収平板の離散座標輻射輸送：参照・検証"
                },
                "note": {
                  "en": "With 32–512 cells, check all ray intensities, spatial flux error, positivity and discrete absorption balance. A separate 4–32-ordinate sweep compares exit flux with the analytic 2pi E3(tau) representation.",
                  "ja": "32〜512セルで全方向の強度誤差・空間フラックス誤差・正値性・離散吸収収支を確認。4〜32方向の別系列は、出射フラックス2pi E3(tau)の解析表示と比較します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=en#radiation-transport-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=ja#radiation-transport-ja-validation"
                }
              }
            ]
          },
          "id": "validation-particles",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-particles/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particles/"
        },
        "title": {
          "en": "Particles, electrostatics, kinetic and radiative transport",
          "ja": "粒子・静電場・運動論・輻射輸送"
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
        "pointer": "/chapters/validation-particles",
        "record_sha256": "c11fc8db09ac4835c6865daa7d76dfd5ffb127ddc76afd637370b1db39feb038",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-particles/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particles/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Particles, electrostatics, kinetic and radiative transport\". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog; DSMC and kinetic transport; Radiation transport and moment methods; Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Electrostatic Vlasov–Poisson equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. The link is the electrostatic Poisson/Laplace field. This is neutral periodic Coulomb Ewald/PME, not an interchange of gravitational masses, signs or boundaries. Linked references: Neutral periodic charges: Ewald and smooth PME — references and comparison conditions; 2D logarithmic FMM with M2M, M2L and L2L — references and comparison conditions; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and comparison conditions; Discrete-ordinate radiation transport through an absorbing slab — references and comparison conditions; Neutral-cell Ewald sums and an independent theta integral — references and checks; Mesh/order convergence of B-spline smooth PME — references and checks; 2D logarithmic FMM with M2M, M2L and L2L — references and checks; Cold-plasma oscillation with electrostatic CIC PIC — references and checks; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and checks; Discrete-ordinate radiation transport through an absorbing slab — references and checks. Scope of linked resources: Check converged Ewald sums for identical neutral periodic charges/conventions, force finite differences and cutoff/mesh refinement. Boundaries and interactions differ from isolated gravitational direct sums. The companion compares energy and every force for the same neutral eight-charge cubic tin-foil cell against a separately implemented theta integral and its own refinement. SPME uses B-spline energy gradients; original Lagrange PME and exact momentum conservation are not claimed. Linked code: Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Linked figures: Neutral periodic charges: Ewald and smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab; Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Particles, electrostatics, kinetic and radiative transport",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-particles"
    },
    "coverage": "Resource metadata for chapter validation-particles. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_particles.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-particles-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Particles, electrostatics, kinetic and radiative transport\". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog; DSMC and kinetic transport; Radiation transport and moment methods; Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Electrostatic Vlasov–Poisson equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. The link is the electrostatic Poisson/Laplace field. This is neutral periodic Coulomb Ewald/PME, not an interchange of gravitational masses, signs or boundaries. Linked references: Neutral periodic charges: Ewald and smooth PME — references and comparison conditions; 2D logarithmic FMM with M2M, M2L and L2L — references and comparison conditions; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and comparison conditions; Discrete-ordinate radiation transport through an absorbing slab — references and comparison conditions; Neutral-cell Ewald sums and an independent theta integral — references and checks; Mesh/order convergence of B-spline smooth PME — references and checks; 2D logarithmic FMM with M2M, M2L and L2L — references and checks; Cold-plasma oscillation with electrostatic CIC PIC — references and checks; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and checks; Discrete-ordinate radiation transport through an absorbing slab — references and checks. Scope of linked resources: Check converged Ewald sums for identical neutral periodic charges/conventions, force finite differences and cutoff/mesh refinement. Boundaries and interactions differ from isolated gravitational direct sums. The companion compares energy and every force for the same neutral eight-charge cubic tin-foil cell against a separately implemented theta integral and its own refinement. SPME uses B-spline energy gradients; original Lagrange PME and exact momentum conservation are not claimed. Linked code: Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Linked figures: Neutral periodic charges: Ewald and smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab; Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-particles",
          "粒子・静電場・運動論・輻射輸送",
          "Particles, electrostatics, kinetic and radiative transport",
          "nma-chapter-validation-particles"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Particles, electrostatics, kinetic and radiative transport",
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
  "id": "nma-chapter-validation-particles",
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
    "validation-particles",
    "粒子・静電場・運動論・輻射輸送",
    "Particles, electrostatics, kinetic and radiative transport",
    "nma-chapter-validation-particles"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Particles, electrostatics, kinetic and radiative transport",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-particles",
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

# Particles, electrostatics, kinetic and radiative transport

NaN metadata entry for the chapter "Particles, electrostatics, kinetic and radiative transport". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog; DSMC and kinetic transport; Radiation transport and moment methods; Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Electrostatic Vlasov–Poisson equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. The link is the electrostatic Poisson/Laplace field. This is neutral periodic Coulomb Ewald/PME, not an interchange of gravitational masses, signs or boundaries. Linked references: Neutral periodic charges: Ewald and smooth PME — references and comparison conditions; 2D logarithmic FMM with M2M, M2L and L2L — references and comparison conditions; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and comparison conditions; Discrete-ordinate radiation transport through an absorbing slab — references and comparison conditions; Neutral-cell Ewald sums and an independent theta integral — references and checks; Mesh/order convergence of B-spline smooth PME — references and checks; 2D logarithmic FMM with M2M, M2L and L2L — references and checks; Cold-plasma oscillation with electrostatic CIC PIC — references and checks; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component — references and checks; Discrete-ordinate radiation transport through an absorbing slab — references and checks. Scope of linked resources: Check converged Ewald sums for identical neutral periodic charges/conventions, force finite differences and cutoff/mesh refinement. Boundaries and interactions differ from isolated gravitational direct sums. The companion compares energy and every force for the same neutral eight-charge cubic tin-foil cell against a separately implemented theta integral and its own refinement. SPME uses B-spline energy gradients; original Lagrange PME and exact momentum conservation are not claimed. Linked code: Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Linked figures: Neutral periodic charges: Ewald and smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab; Neutral-cell Ewald sums and an independent theta integral; Mesh/order convergence of B-spline smooth PME; 2D logarithmic FMM with M2M, M2L and L2L; Cold-plasma oscillation with electrostatic CIC PIC; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; Discrete-ordinate radiation transport through an absorbing slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-particles
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-particles
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

粒子・静電場・運動論・輻射輸送



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
