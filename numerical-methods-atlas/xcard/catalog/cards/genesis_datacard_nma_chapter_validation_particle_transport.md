---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Particles and transport: independent references, conservation and statistical error\". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Independently integrate the Gaussian representation of 1/r and products of one-dimensional theta sums. Use a Poisson transform and analytic neutrality cancellation at small integration arguments, and self-subtracted image sums at large arguments. Integrate analytic theta derivatives for forces. Linked references: Ewald: asymmetric-cell energies and forces versus independent theta integration — references and checks; SPME: mesh, interpolation order, mesh phase and conservation — references and checks; FMM: direct and analytic references, order and tree depth — references and checks; PIC: mesh/time convergence, invariants and particle noise — references and checks; Independently coded PIC spatial pipeline; DSMC collision component: finite-N equilibrium, invariants and statistical error — references and checks; Radiation transport: space/angle convergence and photon statistics — references and checks. Scope of linked resources: Record combined refinement of reference quadrature/theta/image/switch controls and a separate upper-limit 32-to-40 sensitivity. Compare three alpha values, four real and five reciprocal cutoffs, translation/permutation, net force and three energy-difference derivatives. Retain an intentionally inaccurate coarse-cutoff control. Linked code: Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; FMM: direct and analytic references, order and tree depth; PIC: mesh/time convergence, invariants and particle noise; DSMC collision component: finite-N equilibrium, invariants and statistical error; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Scope of linked resources: The saved validation figure for this execution itself."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-particle-transport",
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
      "en": "Particles and transport: independent references, conservation and statistical error",
      "ja": "粒子・輸送：独立参照・保存則・統計誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-particle-transport. See the original record for evidence and limitations."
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
        "id": "validation-particle-transport",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "id": "formulation-ewald-convergence",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Independently integrate the Gaussian representation of 1/r and products of one-dimensional theta sums. Use a Poisson transform and analytic neutrality cancellation at small integration arguments, and self-subtracted image sums at large arguments. Integrate analytic theta derivatives for forces.",
                  "ja": "erfcと逆空間和による主計算とは別に、1/rのGaussian積分と1次元theta関数の積を数値積分します。小さい積分変数ではPoisson変換と中性条件、大きい側では自己項を引いた像和を使い、力はthetaの解析微分から積分します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald-convergence/?lang=en#ewald-convergence-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald-convergence/?lang=ja#ewald-convergence-ja-algorithm"
                }
              },
              {
                "id": "formulation-spme-convergence",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use 16³/24³/40³ meshes, orders four/six and three translations relative to the mesh. Differentiate FFT reciprocal energy through assignment weights; real/self terms share the primary Ewald implementation.",
                  "ja": "16³/24³/40³格子と4/6次Bスプライン、3つの平行移動位相を用います。FFT逆空間エネルギーを割当て重みで位置微分し、実空間・自己項はEwald主計算と共有します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=en#spme-convergence-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=ja#spme-convergence-ja-algorithm"
                }
              },
              {
                "id": "formulation-fmm-convergence",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Retain P2M/M2M/M2L/L2L and near P2P; compare orders 2/4/8/12 and depths two/three. References include independent Cartesian direct sums, a closed-form charge pair and regular-polygon radial/far-field identities.",
                  "ja": "P2M/M2M/M2L/L2Lと近接P2Pを保ち、次数2/4/8/12、深さ2/3を比較します。別のCartesian直接和、二点電荷の閉形式、正多角形の中心力と遠方ポテンシャルを参照にします。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=en#fmm-convergence-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=ja#fmm-convergence-ja-algorithm"
                }
              },
              {
                "id": "formulation-pic-conservation",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "CIC deposition/matched gathering, spectral Poisson and velocity Verlet. The independent time algorithm DOP853 integrates the same particle-grid RHS; compare its own maximum-step refinements.",
                  "ja": "CIC割当て・同じ重みの場補間・スペクトルPoisson・速度Verlet。独立な時間積分法DOP853は同じ粒子格子RHSを積分し、参照自身の最大刻み感度を検査します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=en#pic-conservation-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=ja#pic-conservation-ja-algorithm"
                }
              },
              {
                "id": "formulation-dsmc-statistics",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Uniform random complete matchings and isotropic pair scattering preserve pair momentum/energy. An independent sampler projects Gaussian vectors into the zero-center-of-mass subspace and fixes their radius.",
                  "ja": "ランダムな完全対合と球面一様の散乱で、各対の運動量・エネルギーを保持します。別の標本生成ではGaussianを重心ゼロ部分空間へ射影し、半径を固定します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en#dsmc-statistics-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja#dsmc-statistics-ja-algorithm"
                }
              },
              {
                "id": "formulation-radiation-convergence",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use upstream finite volumes and Gauss-Legendre ordinates; exact exponential propagation removes spatial error in the angle series. Monte Carlo independently tracks survival/absorption using mu=sqrt(U) and exponential optical paths.",
                  "ja": "1次風上有限体積の空間更新とGauss–Legendre方向を使い、角度系列は正確な指数伝播で空間誤差を除きます。MCはmu=sqrt(U)と指数光学距離から生存・吸収を独立に判定します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=en#radiation-convergence-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=ja#radiation-convergence-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "ewald-convergence",
                "image": {
                  "caption": {
                    "en": "Ewald: asymmetric-cell energies and forces versus independent theta integration: saved validation figure for this execution.",
                    "ja": "Ewald：非対称周期セルのエネルギー・力と独立theta積分：この実行例の保存済み検証図。"
                  },
                  "height": 712,
                  "kind": "case-validation",
                  "sha256": "377a985727d54477ba021b571b137562f65979026dc848808d4ad50b81b84492",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png",
                  "width": 1888
                },
                "name": {
                  "en": "Ewald: asymmetric-cell energies and forces versus independent theta integration",
                  "ja": "Ewald：非対称周期セルのエネルギー・力と独立theta積分"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "neutral-periodic-charges",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png"
                }
              },
              {
                "id": "spme-convergence",
                "image": {
                  "caption": {
                    "en": "SPME: mesh, interpolation order, mesh phase and conservation: saved validation figure for this execution.",
                    "ja": "SPME：格子・補間次数・格子位相と保存則：この実行例の保存済み検証図。"
                  },
                  "height": 712,
                  "kind": "case-validation",
                  "sha256": "4207da16dbd3e326736684e40899ced22cd23c00071f5623a1e61d838db52d9e",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png",
                  "width": 1888
                },
                "name": {
                  "en": "SPME: mesh, interpolation order, mesh phase and conservation",
                  "ja": "SPME：格子・補間次数・格子位相と保存則"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "neutral-periodic-charges",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png"
                }
              },
              {
                "id": "fmm-convergence",
                "image": {
                  "caption": {
                    "en": "FMM: direct and analytic references, order and tree depth: saved validation figure for this execution.",
                    "ja": "FMM：直接和・解析配置と展開次数・木の深さ：この実行例の保存済み検証図。"
                  },
                  "height": 712,
                  "kind": "case-validation",
                  "sha256": "9358e2e4e7c7d8cb9f5e0bcb4d6cb7c2cf52f0beb7cc14fe64313261aec5363d",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png",
                  "width": 1888
                },
                "name": {
                  "en": "FMM: direct and analytic references, order and tree depth",
                  "ja": "FMM：直接和・解析配置と展開次数・木の深さ"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "logarithmic-particles",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png"
                }
              },
              {
                "id": "pic-conservation",
                "image": {
                  "caption": {
                    "en": "PIC: mesh/time convergence, invariants and particle noise: saved validation figure for this execution.",
                    "ja": "PIC：格子・時間収束、保存量と粒子雑音：この実行例の保存済み検証図。"
                  },
                  "height": 712,
                  "kind": "case-validation",
                  "sha256": "3263e20e5502a7ba8cf358ab8f9034acda4ec192a1916bae8316f08217b7e412",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png",
                  "width": 1888
                },
                "name": {
                  "en": "PIC: mesh/time convergence, invariants and particle noise",
                  "ja": "PIC：格子・時間収束、保存量と粒子雑音"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "cold-plasma-pic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png"
                }
              },
              {
                "id": "dsmc-statistics",
                "image": {
                  "caption": {
                    "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error: saved validation figure for this execution.",
                    "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差：この実行例の保存済み検証図。"
                  },
                  "height": 712,
                  "kind": "case-validation",
                  "sha256": "4e384a77f7d4288841ef1b99fabe92b1021805bcd8958d8f0ca8da9b869b4303",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png",
                  "width": 1888
                },
                "name": {
                  "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
                  "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "maxwell-collisions",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png"
                }
              },
              {
                "id": "radiation-convergence",
                "image": {
                  "caption": {
                    "en": "Radiation transport: space/angle convergence and photon statistics: saved validation figure for this execution.",
                    "ja": "輻射輸送：空間・角度収束と光子統計：この実行例の保存済み検証図。"
                  },
                  "height": 712,
                  "kind": "case-validation",
                  "sha256": "894bbfc64f1a76efb5ed9f5dc370d916cb8e5dc2d758fddd12f8aed34657f20f",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png",
                  "width": 1888
                },
                "name": {
                  "en": "Radiation transport: space/angle convergence and photon statistics",
                  "ja": "輻射輸送：空間・角度収束と光子統計"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "absorbing-slab",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png"
                }
              }
            ],
            "methods": [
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
                "id": "validation-ewald-convergence",
                "name": {
                  "en": "Ewald: asymmetric-cell energies and forces versus independent theta integration — references and checks",
                  "ja": "Ewald：非対称周期セルのエネルギー・力と独立theta積分：参照・検証"
                },
                "note": {
                  "en": "Record combined refinement of reference quadrature/theta/image/switch controls and a separate upper-limit 32-to-40 sensitivity. Compare three alpha values, four real and five reciprocal cutoffs, translation/permutation, net force and three energy-difference derivatives. Retain an intentionally inaccurate coarse-cutoff control.",
                  "ja": "参照の求積・theta/像の打切り・切替点をまとめて精密化し、上限32→40の感度を別に記録します。alpha3点、実空間4点・逆空間5点、平行移動・並べ替え、合力、エネルギー差分の3成分を比較。粗い打切りの不正確さを検出する対照も残します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald-convergence/?lang=en#ewald-convergence-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ewald-convergence/?lang=ja#ewald-convergence-ja-validation"
                }
              },
              {
                "id": "validation-spme-convergence",
                "name": {
                  "en": "SPME: mesh, interpolation order, mesh phase and conservation — references and checks",
                  "ja": "SPME：格子・補間次数・格子位相と保存則：参照・検証"
                },
                "note": {
                  "en": "Report full energy/force errors against theta integration and explicitly check the shared Ewald path. Store assignment and derivative sums, charge, three finite-difference derivatives, phase spread, finite-mesh net force and a coarse-mesh control.",
                  "ja": "独立thetaエネルギー・全力との差と、共有Ewald経路自体の誤差を明記します。分配の総和・導関数総和、電荷、エネルギー差分3成分、位相間の幅、有限格子の合力と粗い格子の対照を保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=en#spme-convergence-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=ja#spme-convergence-ja-validation"
                }
              },
              {
                "id": "validation-fmm-convergence",
                "name": {
                  "en": "FMM: direct and analytic references, order and tree depth — references and checks",
                  "ja": "FMM：直接和・解析配置と展開次数・木の深さ：参照・検証"
                },
                "note": {
                  "en": "Measure maximum absolute potential/field errors, actual far translations, rotation/translation differences and net charge-weighted force. Detect an inaccurate low-order control.",
                  "ja": "ポテンシャル・場の最大絶対誤差、実際の遠方移動演算、回転・平行移動誤差、電荷を掛けた力の合計を測ります。粗い展開の失敗対照も確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=en#fmm-convergence-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=ja#fmm-convergence-ja-validation"
                }
              },
              {
                "id": "validation-pic-conservation",
                "name": {
                  "en": "PIC: mesh/time convergence, invariants and particle noise — references and checks",
                  "ja": "PIC：格子・時間収束、保存量と粒子雑音：参照・検証"
                },
                "note": {
                  "en": "Refine 16/32/64 grids and dt=.2/.1/.05 separately; distinguish continuum cos(t) from time-reference errors. Record the real odd derivative’s Nyquist null mode separately from Gauss residuals. Compare time-zero CIC mode power at 64 seeds and N=256/1024/4096 with its analytic expectation.",
                  "ja": "16/32/64格子とdt=.2/.1/.05を別に精密化し、線形cos(t)と時間参照の誤差を分離します。実数奇微分のNyquist零モードはGauss残差から分けて記録。時刻0の64seed・N=256/1024/4096のCICモード電力を解析期待値と比較します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=en#pic-conservation-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=ja#pic-conservation-ja-validation"
                }
              },
              {
                "context_execution_id": "pic-conservation",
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
                "id": "validation-dsmc-statistics",
                "name": {
                  "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error — references and checks",
                  "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差：参照・検証"
                },
                "note": {
                  "en": "Check maximum momentum/energy errors over all rounds against deterministic tolerances. Use independent-seed standard errors for six-round anisotropy, four energy-CDF points and fourth moments against the finite-N beta reference. Separate decreasing CDF sampling error with N from finite-N Maxwell bias.",
                  "ja": "全roundの運動量・エネルギーの最大保存誤差は決定論的な許容値で検査します。最初の6roundの異方性、4点のエネルギーCDF、4次モーメントと有限NのBeta参照との差は、独立seed間の標準誤差で測ります。NによるCDF標準誤差の減少と、有限NからMaxwellへの偏りを分けます。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en#dsmc-statistics-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja#dsmc-statistics-ja-validation"
                }
              },
              {
                "id": "validation-radiation-convergence",
                "name": {
                  "en": "Radiation transport: space/angle convergence and photon statistics — references and checks",
                  "ja": "輻射輸送：空間・角度収束と光子統計：参照・検証"
                },
                "note": {
                  "en": "Refine 16–256 cells and 4–64 ordinates separately; compare QUADPACK integration with E3. For 64 seeds and 1024/4096/16384 photons, record mean error, RMSE, binomial standard deviation and observed 95% Clopper–Pearson coverage. Check photon exit-plus-absorption counts, positivity and discrete flux balance.",
                  "ja": "16〜256セル・4〜64方向を別に収束させ、QUADPACK積分とE3を照合。64seed・1024/4096/16384光子で平均誤差、RMSE、二項標準偏差と95% Clopper–Pearson区間の実測被覆を記録します。全光子の出射＋吸収、正値性と離散フラックス収支を確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=en#radiation-convergence-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=ja#radiation-convergence-ja-validation"
                }
              }
            ]
          },
          "id": "validation-particle-transport",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-particle-transport/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particle-transport/"
        },
        "title": {
          "en": "Particles and transport: independent references, conservation and statistical error",
          "ja": "粒子・輸送：独立参照・保存則・統計誤差"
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
        "pointer": "/chapters/validation-particle-transport",
        "record_sha256": "65dc7001fb0cd5034a19c939c8d37d6ff4dc31c87b9e6d2ec905894f4f32904b",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-particle-transport/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particle-transport/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Particles and transport: independent references, conservation and statistical error\". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Independently integrate the Gaussian representation of 1/r and products of one-dimensional theta sums. Use a Poisson transform and analytic neutrality cancellation at small integration arguments, and self-subtracted image sums at large arguments. Integrate analytic theta derivatives for forces. Linked references: Ewald: asymmetric-cell energies and forces versus independent theta integration — references and checks; SPME: mesh, interpolation order, mesh phase and conservation — references and checks; FMM: direct and analytic references, order and tree depth — references and checks; PIC: mesh/time convergence, invariants and particle noise — references and checks; Independently coded PIC spatial pipeline; DSMC collision component: finite-N equilibrium, invariants and statistical error — references and checks; Radiation transport: space/angle convergence and photon statistics — references and checks. Scope of linked resources: Record combined refinement of reference quadrature/theta/image/switch controls and a separate upper-limit 32-to-40 sensitivity. Compare three alpha values, four real and five reciprocal cutoffs, translation/permutation, net force and three energy-difference derivatives. Retain an intentionally inaccurate coarse-cutoff control. Linked code: Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; FMM: direct and analytic references, order and tree depth; PIC: mesh/time convergence, invariants and particle noise; DSMC collision component: finite-N equilibrium, invariants and statistical error; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "Particles and transport: independent references, conservation and statistical error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-particle-transport"
    },
    "coverage": "Resource metadata for chapter validation-particle-transport. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_particle_transport.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-particle-transport-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Particles and transport: independent references, conservation and statistical error\". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Independently integrate the Gaussian representation of 1/r and products of one-dimensional theta sums. Use a Poisson transform and analytic neutrality cancellation at small integration arguments, and self-subtracted image sums at large arguments. Integrate analytic theta derivatives for forces. Linked references: Ewald: asymmetric-cell energies and forces versus independent theta integration — references and checks; SPME: mesh, interpolation order, mesh phase and conservation — references and checks; FMM: direct and analytic references, order and tree depth — references and checks; PIC: mesh/time convergence, invariants and particle noise — references and checks; Independently coded PIC spatial pipeline; DSMC collision component: finite-N equilibrium, invariants and statistical error — references and checks; Radiation transport: space/angle convergence and photon statistics — references and checks. Scope of linked resources: Record combined refinement of reference quadrature/theta/image/switch controls and a separate upper-limit 32-to-40 sensitivity. Compare three alpha values, four real and five reciprocal cutoffs, translation/permutation, net force and three energy-difference derivatives. Retain an intentionally inaccurate coarse-cutoff control. Linked code: Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; FMM: direct and analytic references, order and tree depth; PIC: mesh/time convergence, invariants and particle noise; DSMC collision component: finite-N equilibrium, invariants and statistical error; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-particle-transport",
          "粒子・輸送：独立参照・保存則・統計誤差",
          "Particles and transport: independent references, conservation and statistical error",
          "nma-chapter-validation-particle-transport"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Particles and transport: independent references, conservation and statistical error",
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
  "id": "nma-chapter-validation-particle-transport",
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
    "validation-particle-transport",
    "粒子・輸送：独立参照・保存則・統計誤差",
    "Particles and transport: independent references, conservation and statistical error",
    "nma-chapter-validation-particle-transport"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Particles and transport: independent references, conservation and statistical error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-particle-transport",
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

# Particles and transport: independent references, conservation and statistical error

NaN metadata entry for the chapter "Particles and transport: independent references, conservation and statistical error". Linked methods: Ewald summation; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME; Fast multipole translations; Particle-in-cell / PIC; DSMC and kinetic transport; Radiation transport and moment methods. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Independently integrate the Gaussian representation of 1/r and products of one-dimensional theta sums. Use a Poisson transform and analytic neutrality cancellation at small integration arguments, and self-subtracted image sums at large arguments. Integrate analytic theta derivatives for forces. Linked references: Ewald: asymmetric-cell energies and forces versus independent theta integration — references and checks; SPME: mesh, interpolation order, mesh phase and conservation — references and checks; FMM: direct and analytic references, order and tree depth — references and checks; PIC: mesh/time convergence, invariants and particle noise — references and checks; Independently coded PIC spatial pipeline; DSMC collision component: finite-N equilibrium, invariants and statistical error — references and checks; Radiation transport: space/angle convergence and photon statistics — references and checks. Scope of linked resources: Record combined refinement of reference quadrature/theta/image/switch controls and a separate upper-limit 32-to-40 sensitivity. Compare three alpha values, four real and five reciprocal cutoffs, translation/permutation, net force and three energy-difference derivatives. Retain an intentionally inaccurate coarse-cutoff control. Linked code: Ewald: asymmetric-cell energies and forces versus independent theta integration; SPME: mesh, interpolation order, mesh phase and conservation; FMM: direct and analytic references, order and tree depth; PIC: mesh/time convergence, invariants and particle noise; DSMC collision component: finite-N equilibrium, invariants and statistical error; Radiation transport: space/angle convergence and photon statistics. Scope of linked resources: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-particle-transport
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-particle-transport
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

粒子・輸送：独立参照・保存則・統計誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
