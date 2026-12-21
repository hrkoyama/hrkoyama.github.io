---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Particle gravity: PM, P³M, Tree, multipoles, and multigrid\". Linked methods: Fourier differentiation and evolution; FFT particle–mesh forces; Barnes–Hut octree; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Gravitational particle model; Gravitational particle model; Gravitational particle model; Poisson / Laplace equations; Gravitational particle model; This execution’s formulation and conditions; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 3D periodic Poisson / Fourier manufactured solution — references and comparison conditions; Isolated softened particle gravity: tree versus direct sum — references and comparison conditions; Periodic PM particle mass and internal force — references and comparison conditions; Periodic PM particles: mass, internal force and mesh field — references and checks. Scope of linked resources: Compare against a single manufactured Fourier mode for periodic Poisson with mean density removed. This validates the mesh field rather than a periodic particle direct sum. Linked code: Barnes–Hut: 192 particles against direct summation; Periodic PM particles: mass, internal force and mesh field; Periodic PM particle mass and internal force — code and validation status. Scope of linked resources: Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. Linked figures: 3D periodic Poisson / Fourier manufactured solution; Isolated softened particle gravity: tree versus direct sum; Periodic PM particle mass and internal force. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "particle-gravity",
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
      "en": "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
      "ja": "粒子重力：PM、P³M、ツリー、多重極、マルチグリッド"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter particle-gravity. See the original record for evidence and limitations."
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
        "id": "particle-gravity",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "barnes-hut",
                "method_ids": [
                  "barnes-hut"
                ],
                "name": {
                  "en": "Barnes–Hut: 192 particles against direct summation",
                  "ja": "Barnes–Hut：192粒子と直接和の比較"
                },
                "note": {
                  "en": "Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark.",
                  "ja": "孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/barnes-hut/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/barnes-hut/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "periodic-particles",
                "method_ids": [
                  "cic",
                  "pm"
                ],
                "name": {
                  "en": "Periodic PM particles: mass, internal force and mesh field",
                  "ja": "周期PM粒子群：質量・内力・格子場"
                },
                "note": {
                  "en": "Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.",
                  "ja": "入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-periodic-particles",
                "name": {
                  "en": "Periodic PM particle mass and internal force — code and validation status",
                  "ja": "周期PM粒子群の質量・内力：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-particles/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-particles/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "poisson-3d-periodic",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-3d-periodic",
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "context_problem_id": "isolated-particles",
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "context_problem_id": "periodic-particles",
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "context_problem_id": "periodic-particles",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "id": "formulation-periodic-particles",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "3D periodic L=1 box and 24³ grid, matched CIC and continuum-k² Fourier symbol. Not isolated summation, Ewald, PME or SPME. The analytic sinusoidal mesh check does not certify all close-pair particle forces.",
                  "ja": "3次元周期箱L=1、24³格子、同じCIC配置・補間と連続k²のFourier記号。孤立直接和・Ewald・PME・SPMEではない。正弦密度の解析格子解は粒子近接力全体の精度保証ではない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-periodic-particles-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-periodic-particles-ja"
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
              }
            ],
            "figures": [
              {
                "id": "poisson-3d-periodic",
                "image": {
                  "caption": {
                    "en": "Three stored slices of a 3D periodic Poisson solution, not 3D fluid evolution.",
                    "ja": "保存済み3次元周期Poisson解の3断面。3次元流体計算ではありません。"
                  },
                  "height": 690,
                  "sha256": "8988cdb2747b9da6cc88bc7374275a4238557d7fa24d56ad0756f9435b322bb7",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/field-poisson-3d.png",
                  "width": 1800
                },
                "name": {
                  "en": "3D periodic Poisson / Fourier manufactured solution",
                  "ja": "3次元周期Poisson・Fourier製造解"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-3d-periodic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-3d-periodic/?lang=ja"
                }
              },
              {
                "id": "isolated-particles",
                "image": {
                  "caption": {
                    "en": "Stored relative tree/direct-sum force errors versus opening angle and expansion order.",
                    "ja": "保存済みツリー力と直接和の相対誤差。開き角・展開次数を比較。"
                  },
                  "height": 494,
                  "sha256": "2ed17564aa4a2ceb5570b27b3374d39fc1fec762a9419c939f0f1d329d232722",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/isolated-particles.png",
                  "width": 832
                },
                "name": {
                  "en": "Isolated softened particle gravity: tree versus direct sum",
                  "ja": "孤立粒子群の軟化重力（ツリー・直接和）"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-particles/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-particles/?lang=ja"
                }
              },
              {
                "id": "periodic-particles",
                "image": {
                  "caption": {
                    "en": "Periodic-PM part of a shared figure; isolated-tree comparisons are a separate problem.",
                    "ja": "共有図の周期PM部分。孤立ツリーの比較は別問題です。"
                  },
                  "height": 969,
                  "sha256": "1f3660258f393a6cc54438864c79ce8c48a099b7fd2175047e2387bf4f5612f3",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/particle-gravity.png",
                  "width": 1669
                },
                "name": {
                  "en": "Periodic PM particle mass and internal force",
                  "ja": "周期PM粒子群の質量・内力"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-particles/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-particles/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "poisson-3d-periodic",
                "id": "fourier",
                "name": {
                  "en": "Fourier differentiation and evolution",
                  "ja": "Fourier微分と時間発展"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fourier/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-3d-periodic",
                "id": "pm",
                "name": {
                  "en": "FFT particle–mesh forces",
                  "ja": "FFT粒子格子力"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja"
                }
              },
              {
                "context_problem_id": "isolated-particles",
                "id": "barnes-hut",
                "name": {
                  "en": "Barnes–Hut octree",
                  "ja": "Barnes–Hut八分木"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-particles",
                "id": "cic",
                "name": {
                  "en": "Cloud-in-cell assignment and interpolation",
                  "ja": "Cloud-in-cellの割当てと補間"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-particles",
                "id": "pm",
                "name": {
                  "en": "FFT particle–mesh forces",
                  "ja": "FFT粒子格子力"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja"
                }
              },
              {
                "id": "cic",
                "name": {
                  "en": "Cloud-in-cell assignment and interpolation",
                  "ja": "Cloud-in-cellの割当てと補間"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja"
                }
              },
              {
                "id": "pm",
                "name": {
                  "en": "FFT particle–mesh forces",
                  "ja": "FFT粒子格子力"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-poisson-3d-periodic",
                "name": {
                  "en": "3D periodic Poisson / Fourier manufactured solution — references and comparison conditions",
                  "ja": "3次元周期Poisson・Fourier製造解：参照・比較条件"
                },
                "note": {
                  "en": "Compare against a single manufactured Fourier mode for periodic Poisson with mean density removed. This validates the mesh field rather than a periodic particle direct sum.",
                  "ja": "平均密度を除いた周期Poissonの単一Fourier製造モードと比較します。格子場の検証であり、周期粒子の直接和の検証とは別です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-3d-periodic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-3d-periodic/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-isolated-particles",
                "name": {
                  "en": "Isolated softened particle gravity: tree versus direct sum — references and comparison conditions",
                  "ja": "孤立粒子群の軟化重力（ツリー・直接和）：参照・比較条件"
                },
                "note": {
                  "en": "Direct pair summation with identical particles and Plummer softening is the numerical standard. Compare force errors by tree opening angle and multipole order.",
                  "ja": "同一粒子・同一Plummer軟化の直接対和が数値基準です。ツリー開き角と多重極次数ごとの力誤差を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-particles/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-particles/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-periodic-particles",
                "name": {
                  "en": "Periodic PM particle mass and internal force — references and comparison conditions",
                  "ja": "周期PM粒子群の質量・内力：参照・比較条件"
                },
                "note": {
                  "en": "Check mass conservation, mass-weighted internal force and a manufactured Fourier solution of mesh Poisson. This does not establish force accuracy against a general periodic particle direct sum.",
                  "ja": "質量保存・質量重み付き内力と、格子PoissonのFourier製造解を確認します。一般の周期粒子直接和との力比較を行ったという意味ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-particles/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-particles/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-periodic-particles",
                "name": {
                  "en": "Periodic PM particles: mass, internal force and mesh field — references and checks",
                  "ja": "周期PM粒子群：質量・内力・格子場：参照・検証"
                },
                "note": {
                  "en": "CSV stores each particle's coordinates, mass, acceleration and force. Independent sinusoidal-field diagnostics are JSON metrics. No mesh refinement is misrepresented as analytic particle-force error.",
                  "ja": "CSVは粒子ごとの座標・質量・加速度・力。正弦密度の独立解析場検査はJSONの集計値に保存。PM格子細分化を粒子力の解析誤差として誤表示しない。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=en#periodic-particles-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=ja#periodic-particles-ja-validation"
                }
              }
            ]
          },
          "id": "particle-gravity",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-gravity/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-gravity/"
        },
        "title": {
          "en": "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
          "ja": "粒子重力：PM、P³M、ツリー、多重極、マルチグリッド"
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
        "pointer": "/chapters/particle-gravity",
        "record_sha256": "f34233863196bc9b3c38904a9510353ba4a1a882327761becd643bdc0b9b053a",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-gravity/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-gravity/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Particle gravity: PM, P³M, Tree, multipoles, and multigrid\". Linked methods: Fourier differentiation and evolution; FFT particle–mesh forces; Barnes–Hut octree; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Gravitational particle model; Gravitational particle model; Gravitational particle model; Poisson / Laplace equations; Gravitational particle model; This execution’s formulation and conditions; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 3D periodic Poisson / Fourier manufactured solution — references and comparison conditions; Isolated softened particle gravity: tree versus direct sum — references and comparison conditions; Periodic PM particle mass and internal force — references and comparison conditions; Periodic PM particles: mass, internal force and mesh field — references and checks. Scope of linked resources: Compare against a single manufactured Fourier mode for periodic Poisson with mean density removed. This validates the mesh field rather than a periodic particle direct sum. Linked code: Barnes–Hut: 192 particles against direct summation; Periodic PM particles: mass, internal force and mesh field; Periodic PM particle mass and internal force — code and validation status. Scope of linked resources: Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. Linked figures: 3D periodic Poisson / Fourier manufactured solution; Isolated softened particle gravity: tree versus direct sum; Periodic PM particle mass and internal force. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-particle-gravity"
    },
    "coverage": "Resource metadata for chapter particle-gravity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_particle_gravity.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-particle-gravity-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Particle gravity: PM, P³M, Tree, multipoles, and multigrid\". Linked methods: Fourier differentiation and evolution; FFT particle–mesh forces; Barnes–Hut octree; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Gravitational particle model; Gravitational particle model; Gravitational particle model; Poisson / Laplace equations; Gravitational particle model; This execution’s formulation and conditions; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 3D periodic Poisson / Fourier manufactured solution — references and comparison conditions; Isolated softened particle gravity: tree versus direct sum — references and comparison conditions; Periodic PM particle mass and internal force — references and comparison conditions; Periodic PM particles: mass, internal force and mesh field — references and checks. Scope of linked resources: Compare against a single manufactured Fourier mode for periodic Poisson with mean density removed. This validates the mesh field rather than a periodic particle direct sum. Linked code: Barnes–Hut: 192 particles against direct summation; Periodic PM particles: mass, internal force and mesh field; Periodic PM particle mass and internal force — code and validation status. Scope of linked resources: Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. Linked figures: 3D periodic Poisson / Fourier manufactured solution; Isolated softened particle gravity: tree versus direct sum; Periodic PM particle mass and internal force. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "particle-gravity",
          "粒子重力：PM、P³M、ツリー、多重極、マルチグリッド",
          "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
          "nma-chapter-particle-gravity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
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
  "id": "nma-chapter-particle-gravity",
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
    "particle-gravity",
    "粒子重力：PM、P³M、ツリー、多重極、マルチグリッド",
    "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
    "nma-chapter-particle-gravity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Particle gravity: PM, P³M, Tree, multipoles, and multigrid",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-particle-gravity",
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

# Particle gravity: PM, P³M, Tree, multipoles, and multigrid

NaN metadata entry for the chapter "Particle gravity: PM, P³M, Tree, multipoles, and multigrid". Linked methods: Fourier differentiation and evolution; FFT particle–mesh forces; Barnes–Hut octree; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Cloud-in-cell assignment and interpolation; FFT particle–mesh forces. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Gravitational particle model; Gravitational particle model; Gravitational particle model; Poisson / Laplace equations; Gravitational particle model; This execution’s formulation and conditions; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 3D periodic Poisson / Fourier manufactured solution — references and comparison conditions; Isolated softened particle gravity: tree versus direct sum — references and comparison conditions; Periodic PM particle mass and internal force — references and comparison conditions; Periodic PM particles: mass, internal force and mesh field — references and checks. Scope of linked resources: Compare against a single manufactured Fourier mode for periodic Poisson with mean density removed. This validates the mesh field rather than a periodic particle direct sum. Linked code: Barnes–Hut: 192 particles against direct summation; Periodic PM particles: mass, internal force and mesh field; Periodic PM particle mass and internal force — code and validation status. Scope of linked resources: Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. Linked figures: 3D periodic Poisson / Fourier manufactured solution; Isolated softened particle gravity: tree versus direct sum; Periodic PM particle mass and internal force. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-particle-gravity
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/particle-gravity
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

粒子重力：PM、P³M、ツリー、多重極、マルチグリッド



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
