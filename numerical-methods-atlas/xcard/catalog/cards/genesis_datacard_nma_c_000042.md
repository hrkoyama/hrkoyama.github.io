---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Homogeneous equal-mass isotropic Maxwell collisions; N=16/64/256, 64 independent seeds, zero momentum and sum|v|²=3N. Start with two beams and run 24 collision rounds; rounds are not calibrated physical time.",
      "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000042",
      "kind": "case",
      "legacy_ids": [
        "dsmc-statistics"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/cases.json",
              "pointer": "/4",
              "role": "case-definition",
              "sha256": "1ec20136a79cff1906e35a1bb5167b2c2b46bf1749f93ad85a4a0d9e1ac768e5"
            },
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/inputs.json",
              "role": "input",
              "sha256": "c90c95405e1622affc84c3feaffc50a7f5599fc868741823e26c7840eeda288b"
            },
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/inputs.json",
              "role": "acceptance",
              "sha256": "c90c95405e1622affc84c3feaffc50a7f5599fc868741823e26c7840eeda288b"
            },
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/cases.json",
              "pointer": "/4/equations",
              "role": "reference",
              "sha256": "19e6217715a8737a6876282569c9dddda9b45dda4413ed3178d8c003a30f1896"
            },
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/cases.json",
              "pointer": "/4/validation",
              "role": "reference",
              "sha256": "e16fa9d041cddfb0e472b36e98880dfee4628196734dd59a147bdecdf5f63eab"
            },
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
              "pointer": "/cases/4",
              "role": "saved-result",
              "sha256": "0cb22fe5892ca24c39b31e4f2cdc9b1619cf6911f62e42cf1830bd7bb8863540"
            },
            {
              "path": "code/validated-examples/2026-11-22/particle-transport/verification.json",
              "role": "saved-verification",
              "sha256": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d"
            }
          ],
          "label": {
            "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
            "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
          },
          "problem_refs": [
            "NMA-P-000092@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000061@00"
          ]
        }
      ]
    },
    "legacy_id": "dsmc-statistics",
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
      "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
      "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
    },
    "original_metadata_description": {
      "en": "Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.",
      "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
    },
    "records": [
      {
        "algorithm": {
          "en": "Uniform random complete matchings and isotropic pair scattering preserve pair momentum/energy. An independent sampler projects Gaussian vectors into the zero-center-of-mass subspace and fixes their radius.",
          "ja": "ランダムな完全対合と球面一様の散乱で、各対の運動量・エネルギーを保持します。別の標本生成ではGaussianを重心ゼロ部分空間へ射影し、半径を固定します。"
        },
        "assumptions": {
          "en": "Homogeneous equal-mass isotropic Maxwell collisions; N=16/64/256, 64 independent seeds, zero momentum and sum|v|²=3N. Start with two beams and run 24 collision rounds; rounds are not calibrated physical time.",
          "ja": "等質・等質量・等方散乱のMaxwell分子、N=16/64/256、独立64seed、運動量0、sum|v|²=3N。二つのビームから24round衝突させ、roundは物理時間へ換算しません。"
        },
        "code_files": [
          "kinetic_experiments.py",
          "kinetics.py"
        ],
        "edition": "2026-11-22",
        "editorial_note": {
          "en": "Use the finite-N equilibrium beta law and independent sphere samples at fixed invariants. Account for particle correlation via independent-seed error; collision rounds are not calibrated time or hard-sphere transport.",
          "ja": "保存量を固定した有限N平衡のBeta分布と独立な球面標本を使います。粒子間相関があるので独立seed間の誤差を測り、衝突roundを物理時刻や剛体球輸送へ読み替えません。"
        },
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja"
        },
        "equations": [
          "\\frac{e_i}{3(N-1)/2}\\sim\\mathrm{Beta}\\!\\left(\\frac32,\\frac{3(N-2)}2\\right)",
          "\\mathbb E[v_x^4]=\\frac{9(N-1)}{3N-1},\\qquad\\mathbb E[D_r]=3\\left[\\frac{N-2}{2(N-1)}\\right]^r",
          "e_i=|\\mathbf v_i|^2/2,\\qquad D_r=\\langle v_x^2-(v_y^2+v_z^2)/2\\rangle_r"
        ],
        "execution_navigation": {
          "equations": [],
          "figure": {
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
          "formulation": {
            "latex": [
              "\\frac{e_i}{3(N-1)/2}\\sim\\mathrm{Beta}\\!\\left(\\frac32,\\frac{3(N-2)}2\\right)",
              "\\mathbb E[v_x^4]=\\frac{9(N-1)}{3N-1},\\qquad\\mathbb E[D_r]=3\\left[\\frac{N-2}{2(N-1)}\\right]^r",
              "e_i=|\\mathbf v_i|^2/2,\\qquad D_r=\\langle v_x^2-(v_y^2+v_z^2)/2\\rangle_r"
            ],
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
          "id": "dsmc-statistics",
          "kind": "supplement",
          "methods": [
            {
              "id": "dsmc",
              "name": {
                "en": "DSMC and kinetic transport",
                "ja": "DSMC・運動論輸送"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
            "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja"
                },
                "id": "dsmc",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
                },
                "scope": {
                  "en": "Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
                  "ja": "等質なMaxwell分子のランダム二体衝突で、保存則と平衡分布への緩和を検証します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja"
                },
                "id": "dsmc-statistics",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
                  "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
                },
                "scope": {
                  "en": "Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.",
                  "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/maxwell-collisions/?lang=ja"
            },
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
            }
          },
          "references": {
            "cases": [],
            "note": {
              "en": "Check maximum momentum/energy errors over all rounds against deterministic tolerances. Use independent-seed standard errors for six-round anisotropy, four energy-CDF points and fourth moments against the finite-N beta reference. Separate decreasing CDF sampling error with N from finite-N Maxwell bias.",
              "ja": "全roundの運動量・エネルギーの最大保存誤差は決定論的な許容値で検査します。最初の6roundの異方性、4点のエネルギーCDF、4次モーメントと有限NのBeta参照との差は、独立seed間の標準誤差で測ります。NによるCDF標準誤差の減少と、有限NからMaxwellへの偏りを分けます。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en#dsmc-statistics-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja#dsmc-statistics-ja-validation"
            }
          }
        },
        "group": "particle-transport",
        "id": "dsmc-statistics",
        "limits": {
          "en": "Statistical diagnostics cover fixed 64-seed ensembles, not every seed. Conservation correlates particles within a seed; do not use IID KS p-values. No spatial streaming, collision cells, speed-dependent hard-sphere selection or transport coefficients.",
          "ja": "固定した64seedの統計的診断であり、全seedの保証ではありません。同一seed内の粒子は保存量で相関し、IIDのKS p値へ読み替えません。空間輸送、衝突セル、剛体球の速度依存衝突選択・輸送係数は含みません。"
        },
        "measured": {
          "checks": {
            "analytic_anisotropy": true,
            "energy": true,
            "exact_finite_n_cdf": true,
            "finite_n_distinct_from_maxwell": true,
            "finite_n_fourth_moment": true,
            "independent_equilibrium": true,
            "momentum": true,
            "statistical_error_scaling": true
          },
          "id": "dsmc-statistics",
          "metrics": {
            "anisotropy_standard_errors": 1.6562460503431053,
            "cdf_seed_standard_error_reduction": 3.996517498915623,
            "cdf_standard_errors": 2.244491479985008,
            "fourth_standard_errors": 1.4292752287239299,
            "independent_equilibrium_standard_errors": 1.7114389804398267,
            "maximum_finite_n_maxwell_cdf_bias": 0.01377529224707158,
            "momentum_error": 2.983724378680108e-16,
            "relative_energy_error": 7.401486830834378e-16
          },
          "passed": true,
          "records": [
            {
              "equilibrium_seed": 410000,
              "fourth_moment": 2.648808174751,
              "independent_fourth_moment": 3.4569067588935134,
              "particles": 16,
              "seed": 310000,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410000,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410000,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410000,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410000,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310000,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410001,
              "fourth_moment": 2.084291856572752,
              "independent_fourth_moment": 2.1451544890679757,
              "particles": 16,
              "seed": 310001,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410001,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410001,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410001,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410001,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310001,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410002,
              "fourth_moment": 6.326346457820026,
              "independent_fourth_moment": 4.258396977908834,
              "particles": 16,
              "seed": 310002,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410002,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410002,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.75,
              "energy": 1.5,
              "equilibrium_seed": 410002,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410002,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310002,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410003,
              "fourth_moment": 1.6009308202466206,
              "independent_fourth_moment": 1.4615611816446898,
              "particles": 16,
              "seed": 310003,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.25,
              "equilibrium_seed": 410003,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410003,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410003,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410003,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310003,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410004,
              "fourth_moment": 2.8947760398388915,
              "independent_fourth_moment": 1.6142949368845323,
              "particles": 16,
              "seed": 310004,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410004,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410004,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410004,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410004,
              "independent_cdf": 0.8125,
              "particles": 16,
              "seed": 310004,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410005,
              "fourth_moment": 1.1419222523371626,
              "independent_fourth_moment": 1.3276119980630012,
              "particles": 16,
              "seed": 310005,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410005,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410005,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410005,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410005,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310005,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410006,
              "fourth_moment": 2.310247972470885,
              "independent_fourth_moment": 3.6376873408433252,
              "particles": 16,
              "seed": 310006,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410006,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410006,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410006,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410006,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310006,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410007,
              "fourth_moment": 2.10917057077061,
              "independent_fourth_moment": 2.871513626526335,
              "particles": 16,
              "seed": 310007,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410007,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410007,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.4375,
              "energy": 1.5,
              "equilibrium_seed": 410007,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410007,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310007,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410008,
              "fourth_moment": 2.5914463880161644,
              "independent_fourth_moment": 0.9963951468442593,
              "particles": 16,
              "seed": 310008,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410008,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410008,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410008,
              "independent_cdf": 0.75,
              "particles": 16,
              "seed": 310008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410008,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310008,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410009,
              "fourth_moment": 1.426132225468548,
              "independent_fourth_moment": 1.0317997987012744,
              "particles": 16,
              "seed": 310009,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410009,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410009,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410009,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410009,
              "independent_cdf": 0.8125,
              "particles": 16,
              "seed": 310009,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410010,
              "fourth_moment": 3.0058639935922824,
              "independent_fourth_moment": 3.3456976415096253,
              "particles": 16,
              "seed": 310010,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410010,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410010,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410010,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410010,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310010,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410011,
              "fourth_moment": 1.9022545605866048,
              "independent_fourth_moment": 0.9098624962117248,
              "particles": 16,
              "seed": 310011,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410011,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.4375,
              "energy": 0.75,
              "equilibrium_seed": 410011,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410011,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410011,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310011,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410012,
              "fourth_moment": 1.2972965995445427,
              "independent_fourth_moment": 2.7191950006986976,
              "particles": 16,
              "seed": 310012,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410012,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 0.75,
              "equilibrium_seed": 410012,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410012,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410012,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310012,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410013,
              "fourth_moment": 2.615707641916693,
              "independent_fourth_moment": 1.371806045364698,
              "particles": 16,
              "seed": 310013,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410013,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410013,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410013,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410013,
              "independent_cdf": 1.0,
              "particles": 16,
              "seed": 310013,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410014,
              "fourth_moment": 1.530114671010094,
              "independent_fourth_moment": 2.6874793333026186,
              "particles": 16,
              "seed": 310014,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410014,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410014,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410014,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410014,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310014,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410015,
              "fourth_moment": 3.1349088997264443,
              "independent_fourth_moment": 2.9460081989434608,
              "particles": 16,
              "seed": 310015,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410015,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410015,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410015,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410015,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310015,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410016,
              "fourth_moment": 3.594755683582558,
              "independent_fourth_moment": 0.9874479079315744,
              "particles": 16,
              "seed": 310016,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410016,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410016,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410016,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410016,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310016,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410017,
              "fourth_moment": 1.6038772297042638,
              "independent_fourth_moment": 2.586702231640497,
              "particles": 16,
              "seed": 310017,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410017,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410017,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410017,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410017,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310017,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410018,
              "fourth_moment": 2.348884255967753,
              "independent_fourth_moment": 2.6539967127818698,
              "particles": 16,
              "seed": 310018,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410018,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410018,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410018,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410018,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310018,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410019,
              "fourth_moment": 1.5065919888542816,
              "independent_fourth_moment": 2.076565958065933,
              "particles": 16,
              "seed": 310019,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410019,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410019,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410019,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410019,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310019,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410020,
              "fourth_moment": 3.9896508731813567,
              "independent_fourth_moment": 2.7748717271449013,
              "particles": 16,
              "seed": 310020,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410020,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410020,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410020,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410020,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310020,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410021,
              "fourth_moment": 3.5817215179515065,
              "independent_fourth_moment": 2.134410587042332,
              "particles": 16,
              "seed": 310021,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410021,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410021,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410021,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410021,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310021,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410022,
              "fourth_moment": 3.82297576465913,
              "independent_fourth_moment": 3.9527676341101436,
              "particles": 16,
              "seed": 310022,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410022,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410022,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410022,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410022,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310022,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410023,
              "fourth_moment": 3.3172864067738406,
              "independent_fourth_moment": 3.991965237873302,
              "particles": 16,
              "seed": 310023,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410023,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410023,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410023,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410023,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310023,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410024,
              "fourth_moment": 5.663479156174228,
              "independent_fourth_moment": 2.1039605787083886,
              "particles": 16,
              "seed": 310024,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410024,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410024,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.75,
              "energy": 1.5,
              "equilibrium_seed": 410024,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410024,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310024,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410025,
              "fourth_moment": 2.670898333985998,
              "independent_fourth_moment": 4.266686611894237,
              "particles": 16,
              "seed": 310025,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410025,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410025,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.4375,
              "energy": 1.5,
              "equilibrium_seed": 410025,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310025,
              "series": "cdf-seed"
            },
            {
              "cdf": 1.0,
              "energy": 3.0,
              "equilibrium_seed": 410025,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310025,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410026,
              "fourth_moment": 4.748126857648059,
              "independent_fourth_moment": 4.122702941193736,
              "particles": 16,
              "seed": 310026,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410026,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410026,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410026,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410026,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310026,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410027,
              "fourth_moment": 1.4041102171347994,
              "independent_fourth_moment": 1.0535587631202983,
              "particles": 16,
              "seed": 310027,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410027,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410027,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410027,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410027,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310027,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410028,
              "fourth_moment": 1.4031335849952096,
              "independent_fourth_moment": 3.5597284085579046,
              "particles": 16,
              "seed": 310028,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410028,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410028,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410028,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410028,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310028,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410029,
              "fourth_moment": 1.3552235238446486,
              "independent_fourth_moment": 3.004033791005961,
              "particles": 16,
              "seed": 310029,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410029,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410029,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410029,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410029,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310029,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410030,
              "fourth_moment": 1.5970030657540415,
              "independent_fourth_moment": 1.0504914656347455,
              "particles": 16,
              "seed": 310030,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410030,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410030,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410030,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410030,
              "independent_cdf": 0.8125,
              "particles": 16,
              "seed": 310030,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410031,
              "fourth_moment": 0.9632775884957712,
              "independent_fourth_moment": 1.3924979355236942,
              "particles": 16,
              "seed": 310031,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410031,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410031,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410031,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410031,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310031,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410032,
              "fourth_moment": 0.3206458718282764,
              "independent_fourth_moment": 2.182839984395723,
              "particles": 16,
              "seed": 310032,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410032,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410032,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410032,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410032,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310032,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410033,
              "fourth_moment": 2.4021049269160395,
              "independent_fourth_moment": 3.6834527460697464,
              "particles": 16,
              "seed": 310033,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410033,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410033,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410033,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410033,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310033,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410034,
              "fourth_moment": 1.482407358151411,
              "independent_fourth_moment": 1.808053842190746,
              "particles": 16,
              "seed": 310034,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410034,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410034,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410034,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410034,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310034,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410035,
              "fourth_moment": 1.0470338735902276,
              "independent_fourth_moment": 1.088806779143194,
              "particles": 16,
              "seed": 310035,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410035,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410035,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410035,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410035,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310035,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410036,
              "fourth_moment": 0.9144382886788603,
              "independent_fourth_moment": 0.5649479129500419,
              "particles": 16,
              "seed": 310036,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410036,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410036,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410036,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410036,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310036,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410037,
              "fourth_moment": 2.0627237607277644,
              "independent_fourth_moment": 1.76050172138452,
              "particles": 16,
              "seed": 310037,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410037,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410037,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410037,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410037,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310037,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410038,
              "fourth_moment": 3.160906369420413,
              "independent_fourth_moment": 5.984977256660071,
              "particles": 16,
              "seed": 310038,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410038,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410038,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410038,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410038,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310038,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410039,
              "fourth_moment": 1.350140294095039,
              "independent_fourth_moment": 4.2410649901603295,
              "particles": 16,
              "seed": 310039,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410039,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410039,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410039,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410039,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310039,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410040,
              "fourth_moment": 0.9793424268822426,
              "independent_fourth_moment": 1.1034530128568385,
              "particles": 16,
              "seed": 310040,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.25,
              "equilibrium_seed": 410040,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.4375,
              "energy": 0.75,
              "equilibrium_seed": 410040,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410040,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410040,
              "independent_cdf": 1.0,
              "particles": 16,
              "seed": 310040,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410041,
              "fourth_moment": 2.0241210577701514,
              "independent_fourth_moment": 3.5758298463845257,
              "particles": 16,
              "seed": 310041,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410041,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410041,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.75,
              "energy": 1.5,
              "equilibrium_seed": 410041,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410041,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310041,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410042,
              "fourth_moment": 0.7490777849632311,
              "independent_fourth_moment": 4.779583516744026,
              "particles": 16,
              "seed": 310042,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410042,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410042,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410042,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410042,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310042,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410043,
              "fourth_moment": 2.3875643875930885,
              "independent_fourth_moment": 0.7806289067511278,
              "particles": 16,
              "seed": 310043,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410043,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.75,
              "equilibrium_seed": 410043,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410043,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410043,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310043,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410044,
              "fourth_moment": 2.0962317280632847,
              "independent_fourth_moment": 4.514711565854255,
              "particles": 16,
              "seed": 310044,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410044,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410044,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 1.5,
              "equilibrium_seed": 410044,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310044,
              "series": "cdf-seed"
            },
            {
              "cdf": 1.0,
              "energy": 3.0,
              "equilibrium_seed": 410044,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310044,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410045,
              "fourth_moment": 2.4621124013802467,
              "independent_fourth_moment": 2.2371679171592396,
              "particles": 16,
              "seed": 310045,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410045,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.75,
              "equilibrium_seed": 410045,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410045,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410045,
              "independent_cdf": 1.0,
              "particles": 16,
              "seed": 310045,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410046,
              "fourth_moment": 2.5191689744659427,
              "independent_fourth_moment": 2.110771705109687,
              "particles": 16,
              "seed": 310046,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410046,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410046,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410046,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410046,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310046,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410047,
              "fourth_moment": 2.47575222169979,
              "independent_fourth_moment": 5.747229460345288,
              "particles": 16,
              "seed": 310047,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410047,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410047,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410047,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410047,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310047,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410048,
              "fourth_moment": 4.316698529372024,
              "independent_fourth_moment": 2.4954484655490576,
              "particles": 16,
              "seed": 310048,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410048,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410048,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410048,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410048,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310048,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410049,
              "fourth_moment": 1.5637201958465572,
              "independent_fourth_moment": 2.2886189900305025,
              "particles": 16,
              "seed": 310049,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410049,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 410049,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410049,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410049,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310049,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410050,
              "fourth_moment": 1.2771115659750243,
              "independent_fourth_moment": 3.759020908590415,
              "particles": 16,
              "seed": 310050,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410050,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410050,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410050,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410050,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310050,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410051,
              "fourth_moment": 2.7484625985096764,
              "independent_fourth_moment": 4.385794907305147,
              "particles": 16,
              "seed": 310051,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410051,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410051,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410051,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410051,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310051,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410052,
              "fourth_moment": 1.1428754240727557,
              "independent_fourth_moment": 3.5534219746380487,
              "particles": 16,
              "seed": 310052,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.25,
              "equilibrium_seed": 410052,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410052,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410052,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410052,
              "independent_cdf": 0.8125,
              "particles": 16,
              "seed": 310052,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410053,
              "fourth_moment": 2.4428160609803404,
              "independent_fourth_moment": 5.011938367061181,
              "particles": 16,
              "seed": 310053,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.25,
              "equilibrium_seed": 410053,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.4375,
              "energy": 0.75,
              "equilibrium_seed": 410053,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410053,
              "independent_cdf": 0.5625,
              "particles": 16,
              "seed": 310053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410053,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310053,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410054,
              "fourth_moment": 5.740492815834658,
              "independent_fourth_moment": 0.6173336412455885,
              "particles": 16,
              "seed": 310054,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410054,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410054,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410054,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410054,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310054,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410055,
              "fourth_moment": 4.871975996108823,
              "independent_fourth_moment": 10.389033683380607,
              "particles": 16,
              "seed": 310055,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410055,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.4375,
              "energy": 0.75,
              "equilibrium_seed": 410055,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410055,
              "independent_cdf": 0.75,
              "particles": 16,
              "seed": 310055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410055,
              "independent_cdf": 0.8125,
              "particles": 16,
              "seed": 310055,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410056,
              "fourth_moment": 11.48757631764227,
              "independent_fourth_moment": 3.242347807153482,
              "particles": 16,
              "seed": 310056,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410056,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410056,
              "independent_cdf": 0.375,
              "particles": 16,
              "seed": 310056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410056,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410056,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310056,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410057,
              "fourth_moment": 2.9334837065117614,
              "independent_fourth_moment": 1.4038671547077173,
              "particles": 16,
              "seed": 310057,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410057,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.75,
              "equilibrium_seed": 410057,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 410057,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 410057,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310057,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410058,
              "fourth_moment": 2.566932850435835,
              "independent_fourth_moment": 1.0929358198294268,
              "particles": 16,
              "seed": 310058,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410058,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410058,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410058,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410058,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310058,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410059,
              "fourth_moment": 0.8463054305445488,
              "independent_fourth_moment": 1.2534952248198326,
              "particles": 16,
              "seed": 310059,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410059,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410059,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.75,
              "energy": 1.5,
              "equilibrium_seed": 410059,
              "independent_cdf": 0.5,
              "particles": 16,
              "seed": 310059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410059,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310059,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410060,
              "fourth_moment": 3.4871212024613563,
              "independent_fourth_moment": 0.43502388338157005,
              "particles": 16,
              "seed": 310060,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410060,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.75,
              "equilibrium_seed": 410060,
              "independent_cdf": 0.1875,
              "particles": 16,
              "seed": 310060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410060,
              "independent_cdf": 0.625,
              "particles": 16,
              "seed": 310060,
              "series": "cdf-seed"
            },
            {
              "cdf": 1.0,
              "energy": 3.0,
              "equilibrium_seed": 410060,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310060,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410061,
              "fourth_moment": 3.3254958639946537,
              "independent_fourth_moment": 0.8647935938958824,
              "particles": 16,
              "seed": 310061,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 410061,
              "independent_cdf": 0.125,
              "particles": 16,
              "seed": 310061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 410061,
              "independent_cdf": 0.3125,
              "particles": 16,
              "seed": 310061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5,
              "energy": 1.5,
              "equilibrium_seed": 410061,
              "independent_cdf": 0.6875,
              "particles": 16,
              "seed": 310061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410061,
              "independent_cdf": 0.9375,
              "particles": 16,
              "seed": 310061,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410062,
              "fourth_moment": 1.7338320218919105,
              "independent_fourth_moment": 5.08789273956257,
              "particles": 16,
              "seed": 310062,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 410062,
              "independent_cdf": 0.0,
              "particles": 16,
              "seed": 310062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 410062,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 410062,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 410062,
              "independent_cdf": 0.875,
              "particles": 16,
              "seed": 310062,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 410063,
              "fourth_moment": 3.318536513509416,
              "independent_fourth_moment": 4.459217207941309,
              "particles": 16,
              "seed": 310063,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0,
              "energy": 0.25,
              "equilibrium_seed": 410063,
              "independent_cdf": 0.0625,
              "particles": 16,
              "seed": 310063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 410063,
              "independent_cdf": 0.25,
              "particles": 16,
              "seed": 310063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 410063,
              "independent_cdf": 0.4375,
              "particles": 16,
              "seed": 310063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 410063,
              "independent_cdf": 1.0,
              "particles": 16,
              "seed": 310063,
              "series": "cdf-seed"
            },
            {
              "energy": 0.25,
              "exact_finite_n": 0.07560933246755366,
              "independent_mean": 0.08203125,
              "independent_standard_error": 0.008452803398438812,
              "maxwell_limit": 0.08110858834532418,
              "mean": 0.0888671875,
              "particles": 16,
              "replicate_rmse": 0.06832664505631171,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.008444740736375552
            },
            {
              "energy": 0.75,
              "exact_finite_n": 0.3039543774167159,
              "independent_mean": 0.318359375,
              "independent_standard_error": 0.00971589520510883,
              "maxwell_limit": 0.31772966966378746,
              "mean": 0.29296875,
              "particles": 16,
              "replicate_rmse": 0.08966602217772572,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.01121175086749973
            },
            {
              "energy": 1.5,
              "exact_finite_n": 0.597717773653397,
              "independent_mean": 0.58984375,
              "independent_standard_error": 0.00932474543117134,
              "maxwell_limit": 0.6083748237289109,
              "mean": 0.5947265625,
              "particles": 16,
              "replicate_rmse": 0.08123909492878291,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.01022822363565685
            },
            {
              "energy": 3.0,
              "exact_finite_n": 0.8922286405812567,
              "independent_mean": 0.8984375,
              "independent_standard_error": 0.005654272378560515,
              "maxwell_limit": 0.8883897749052875,
              "mean": 0.8896484375,
              "particles": 16,
              "replicate_rmse": 0.049158849106738865,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.006184895833333334
            },
            {
              "exact_finite_n": 2.872340425531915,
              "independent_mean": 2.7343432030764028,
              "independent_standard_error": 0.21416037101223687,
              "maxwell_limit": 3.0,
              "mean": 2.569194124895225,
              "particles": 16,
              "seeds": 64,
              "series": "fourth-moment",
              "standard_error": 0.21209791826263016
            },
            {
              "expected": 3.0,
              "mean": 2.9999999999999996,
              "particles": 16,
              "round": 0,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.0
            },
            {
              "expected": 1.4,
              "mean": 1.345018858101106,
              "particles": 16,
              "round": 1,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.08645616489277717
            },
            {
              "expected": 0.6533333333333333,
              "mean": 0.7126818868094155,
              "particles": 16,
              "round": 2,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.07356805971208767
            },
            {
              "expected": 0.30488888888888893,
              "mean": 0.4003959821857954,
              "particles": 16,
              "round": 3,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.0660150882248429
            },
            {
              "expected": 0.14228148148148148,
              "mean": 0.18830718389571846,
              "particles": 16,
              "round": 4,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.06391891227424655
            },
            {
              "expected": 0.06639802469135803,
              "mean": 0.06421739471843782,
              "particles": 16,
              "round": 5,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.05279769323632857
            },
            {
              "expected": 0.030985744855967084,
              "mean": 0.08735754643093635,
              "particles": 16,
              "round": 6,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.05078628271254603
            },
            {
              "equilibrium_seed": 411000,
              "fourth_moment": 1.747487310139418,
              "independent_fourth_moment": 2.9885015433996243,
              "particles": 64,
              "seed": 311000,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411000,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411000,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411000,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411000,
              "independent_cdf": 0.9375,
              "particles": 64,
              "seed": 311000,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411001,
              "fourth_moment": 2.4407599764973775,
              "independent_fourth_moment": 2.6683978218097457,
              "particles": 64,
              "seed": 311001,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411001,
              "independent_cdf": 0.046875,
              "particles": 64,
              "seed": 311001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411001,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.671875,
              "energy": 1.5,
              "equilibrium_seed": 411001,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 411001,
              "independent_cdf": 0.9375,
              "particles": 64,
              "seed": 311001,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411002,
              "fourth_moment": 3.8306927396244523,
              "independent_fourth_moment": 2.1777278207880757,
              "particles": 64,
              "seed": 311002,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411002,
              "independent_cdf": 0.125,
              "particles": 64,
              "seed": 311002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 411002,
              "independent_cdf": 0.3125,
              "particles": 64,
              "seed": 311002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411002,
              "independent_cdf": 0.625,
              "particles": 64,
              "seed": 311002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411002,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311002,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411003,
              "fourth_moment": 3.974119975425615,
              "independent_fourth_moment": 2.8243910399088277,
              "particles": 64,
              "seed": 311003,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411003,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411003,
              "independent_cdf": 0.375,
              "particles": 64,
              "seed": 311003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411003,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411003,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311003,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411004,
              "fourth_moment": 3.1180111981142926,
              "independent_fourth_moment": 1.6047642377339653,
              "particles": 64,
              "seed": 311004,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.03125,
              "energy": 0.25,
              "equilibrium_seed": 411004,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411004,
              "independent_cdf": 0.25,
              "particles": 64,
              "seed": 311004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411004,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411004,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311004,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411005,
              "fourth_moment": 3.9637048022480474,
              "independent_fourth_moment": 1.5749253801432728,
              "particles": 64,
              "seed": 311005,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.140625,
              "energy": 0.25,
              "equilibrium_seed": 411005,
              "independent_cdf": 0.046875,
              "particles": 64,
              "seed": 311005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411005,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.703125,
              "energy": 1.5,
              "equilibrium_seed": 411005,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8125,
              "energy": 3.0,
              "equilibrium_seed": 411005,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311005,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411006,
              "fourth_moment": 2.5821504965857747,
              "independent_fourth_moment": 2.068284037891862,
              "particles": 64,
              "seed": 311006,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411006,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411006,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411006,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411006,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311006,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411007,
              "fourth_moment": 1.71305929526202,
              "independent_fourth_moment": 3.1845494185352043,
              "particles": 64,
              "seed": 311007,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.03125,
              "energy": 0.25,
              "equilibrium_seed": 411007,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 411007,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411007,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411007,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311007,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411008,
              "fourth_moment": 1.7890312073905714,
              "independent_fourth_moment": 4.383682339378525,
              "particles": 64,
              "seed": 311008,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411008,
              "independent_cdf": 0.046875,
              "particles": 64,
              "seed": 311008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.203125,
              "energy": 0.75,
              "equilibrium_seed": 411008,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411008,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 411008,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311008,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411009,
              "fourth_moment": 3.682414012035368,
              "independent_fourth_moment": 2.8665581198682677,
              "particles": 64,
              "seed": 311009,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.03125,
              "energy": 0.25,
              "equilibrium_seed": 411009,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411009,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.65625,
              "energy": 1.5,
              "equilibrium_seed": 411009,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411009,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311009,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411010,
              "fourth_moment": 3.5865507895918065,
              "independent_fourth_moment": 1.9651561607453614,
              "particles": 64,
              "seed": 311010,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411010,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.390625,
              "energy": 0.75,
              "equilibrium_seed": 411010,
              "independent_cdf": 0.3125,
              "particles": 64,
              "seed": 311010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411010,
              "independent_cdf": 0.640625,
              "particles": 64,
              "seed": 311010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411010,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311010,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411011,
              "fourth_moment": 1.5900304402157142,
              "independent_fourth_moment": 2.2846946368636125,
              "particles": 64,
              "seed": 311011,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411011,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411011,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411011,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411011,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311011,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411012,
              "fourth_moment": 3.1601502339183263,
              "independent_fourth_moment": 3.6660882232855667,
              "particles": 64,
              "seed": 311012,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411012,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411012,
              "independent_cdf": 0.375,
              "particles": 64,
              "seed": 311012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411012,
              "independent_cdf": 0.625,
              "particles": 64,
              "seed": 311012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 411012,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311012,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411013,
              "fourth_moment": 3.9481191520002654,
              "independent_fourth_moment": 3.0788162401576304,
              "particles": 64,
              "seed": 311013,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411013,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411013,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411013,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411013,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311013,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411014,
              "fourth_moment": 4.109016393026772,
              "independent_fourth_moment": 1.8244243441788852,
              "particles": 64,
              "seed": 311014,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411014,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.34375,
              "energy": 0.75,
              "equilibrium_seed": 411014,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.65625,
              "energy": 1.5,
              "equilibrium_seed": 411014,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.84375,
              "energy": 3.0,
              "equilibrium_seed": 411014,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311014,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411015,
              "fourth_moment": 1.7914617104848658,
              "independent_fourth_moment": 5.854293044864042,
              "particles": 64,
              "seed": 311015,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411015,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411015,
              "independent_cdf": 0.453125,
              "particles": 64,
              "seed": 311015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411015,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411015,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311015,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411016,
              "fourth_moment": 2.891249834849197,
              "independent_fourth_moment": 2.7241518947858685,
              "particles": 64,
              "seed": 311016,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.03125,
              "energy": 0.25,
              "equilibrium_seed": 411016,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411016,
              "independent_cdf": 0.25,
              "particles": 64,
              "seed": 311016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411016,
              "independent_cdf": 0.640625,
              "particles": 64,
              "seed": 311016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411016,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311016,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411017,
              "fourth_moment": 2.572902274817076,
              "independent_fourth_moment": 2.9444617913496134,
              "particles": 64,
              "seed": 311017,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411017,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 411017,
              "independent_cdf": 0.390625,
              "particles": 64,
              "seed": 311017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411017,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 411017,
              "independent_cdf": 0.828125,
              "particles": 64,
              "seed": 311017,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411018,
              "fourth_moment": 2.715063816731066,
              "independent_fourth_moment": 2.338729952875261,
              "particles": 64,
              "seed": 311018,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411018,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411018,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411018,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.84375,
              "energy": 3.0,
              "equilibrium_seed": 411018,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311018,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411019,
              "fourth_moment": 4.186436937749647,
              "independent_fourth_moment": 2.343637577138094,
              "particles": 64,
              "seed": 311019,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411019,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411019,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.640625,
              "energy": 1.5,
              "equilibrium_seed": 411019,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411019,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311019,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411020,
              "fourth_moment": 3.593927449901138,
              "independent_fourth_moment": 2.9343591985191133,
              "particles": 64,
              "seed": 311020,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411020,
              "independent_cdf": 0.046875,
              "particles": 64,
              "seed": 311020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411020,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411020,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411020,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311020,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411021,
              "fourth_moment": 2.076411721943411,
              "independent_fourth_moment": 2.0161786962792116,
              "particles": 64,
              "seed": 311021,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411021,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.234375,
              "energy": 0.75,
              "equilibrium_seed": 411021,
              "independent_cdf": 0.25,
              "particles": 64,
              "seed": 311021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411021,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.84375,
              "energy": 3.0,
              "equilibrium_seed": 411021,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311021,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411022,
              "fourth_moment": 4.005980817209002,
              "independent_fourth_moment": 2.163868100491772,
              "particles": 64,
              "seed": 311022,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411022,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.390625,
              "energy": 0.75,
              "equilibrium_seed": 411022,
              "independent_cdf": 0.25,
              "particles": 64,
              "seed": 311022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.671875,
              "energy": 1.5,
              "equilibrium_seed": 411022,
              "independent_cdf": 0.625,
              "particles": 64,
              "seed": 311022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.84375,
              "energy": 3.0,
              "equilibrium_seed": 411022,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311022,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411023,
              "fourth_moment": 2.160270797046439,
              "independent_fourth_moment": 1.7031604942312828,
              "particles": 64,
              "seed": 311023,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411023,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411023,
              "independent_cdf": 0.265625,
              "particles": 64,
              "seed": 311023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.546875,
              "energy": 1.5,
              "equilibrium_seed": 411023,
              "independent_cdf": 0.671875,
              "particles": 64,
              "seed": 311023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 411023,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311023,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411024,
              "fourth_moment": 2.637795061114721,
              "independent_fourth_moment": 1.5607170740009146,
              "particles": 64,
              "seed": 311024,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411024,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411024,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411024,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411024,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311024,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411025,
              "fourth_moment": 4.323228274296035,
              "independent_fourth_moment": 2.949706889366416,
              "particles": 64,
              "seed": 311025,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411025,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 411025,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411025,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411025,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311025,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411026,
              "fourth_moment": 4.472752355475874,
              "independent_fourth_moment": 4.661327088355761,
              "particles": 64,
              "seed": 311026,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411026,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 411026,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411026,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 411026,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311026,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411027,
              "fourth_moment": 1.8471270377164573,
              "independent_fourth_moment": 3.2517169684489495,
              "particles": 64,
              "seed": 311027,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.03125,
              "energy": 0.25,
              "equilibrium_seed": 411027,
              "independent_cdf": 0.046875,
              "particles": 64,
              "seed": 311027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.203125,
              "energy": 0.75,
              "equilibrium_seed": 411027,
              "independent_cdf": 0.265625,
              "particles": 64,
              "seed": 311027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.703125,
              "energy": 1.5,
              "equilibrium_seed": 411027,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411027,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311027,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411028,
              "fourth_moment": 2.6422669740055165,
              "independent_fourth_moment": 2.356196397441416,
              "particles": 64,
              "seed": 311028,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411028,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.21875,
              "energy": 0.75,
              "equilibrium_seed": 411028,
              "independent_cdf": 0.25,
              "particles": 64,
              "seed": 311028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411028,
              "independent_cdf": 0.625,
              "particles": 64,
              "seed": 311028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 411028,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311028,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411029,
              "fourth_moment": 4.827746080417505,
              "independent_fourth_moment": 2.2811784609825,
              "particles": 64,
              "seed": 311029,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411029,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411029,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411029,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411029,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311029,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411030,
              "fourth_moment": 2.6691235729958223,
              "independent_fourth_moment": 3.469407488636036,
              "particles": 64,
              "seed": 311030,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411030,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411030,
              "independent_cdf": 0.3125,
              "particles": 64,
              "seed": 311030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411030,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411030,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311030,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411031,
              "fourth_moment": 1.3364723596628618,
              "independent_fourth_moment": 1.8613322078530303,
              "particles": 64,
              "seed": 311031,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411031,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.21875,
              "energy": 0.75,
              "equilibrium_seed": 411031,
              "independent_cdf": 0.40625,
              "particles": 64,
              "seed": 311031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.671875,
              "energy": 1.5,
              "equilibrium_seed": 411031,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411031,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311031,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411032,
              "fourth_moment": 2.18051811168142,
              "independent_fourth_moment": 2.800407195525156,
              "particles": 64,
              "seed": 311032,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411032,
              "independent_cdf": 0.015625,
              "particles": 64,
              "seed": 311032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411032,
              "independent_cdf": 0.234375,
              "particles": 64,
              "seed": 311032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.640625,
              "energy": 1.5,
              "equilibrium_seed": 411032,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411032,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311032,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411033,
              "fourth_moment": 2.981954804716565,
              "independent_fourth_moment": 2.1319068205121545,
              "particles": 64,
              "seed": 311033,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 411033,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 411033,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.640625,
              "energy": 1.5,
              "equilibrium_seed": 411033,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 411033,
              "independent_cdf": 0.828125,
              "particles": 64,
              "seed": 311033,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411034,
              "fourth_moment": 2.0995931672067862,
              "independent_fourth_moment": 2.940712285263669,
              "particles": 64,
              "seed": 311034,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411034,
              "independent_cdf": 0.125,
              "particles": 64,
              "seed": 311034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411034,
              "independent_cdf": 0.390625,
              "particles": 64,
              "seed": 311034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411034,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411034,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311034,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411035,
              "fourth_moment": 2.146577620897472,
              "independent_fourth_moment": 3.29982975571519,
              "particles": 64,
              "seed": 311035,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411035,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411035,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.640625,
              "energy": 1.5,
              "equilibrium_seed": 411035,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411035,
              "independent_cdf": 0.84375,
              "particles": 64,
              "seed": 311035,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411036,
              "fourth_moment": 2.526064991673409,
              "independent_fourth_moment": 2.9411265937164233,
              "particles": 64,
              "seed": 311036,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411036,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.390625,
              "energy": 0.75,
              "equilibrium_seed": 411036,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 411036,
              "independent_cdf": 0.625,
              "particles": 64,
              "seed": 311036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.84375,
              "energy": 3.0,
              "equilibrium_seed": 411036,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311036,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411037,
              "fourth_moment": 3.437567629573428,
              "independent_fourth_moment": 2.98874667104364,
              "particles": 64,
              "seed": 311037,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411037,
              "independent_cdf": 0.03125,
              "particles": 64,
              "seed": 311037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.390625,
              "energy": 0.75,
              "equilibrium_seed": 411037,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411037,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411037,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311037,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411038,
              "fourth_moment": 2.2783327674162512,
              "independent_fourth_moment": 1.578097929236359,
              "particles": 64,
              "seed": 311038,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411038,
              "independent_cdf": 0.125,
              "particles": 64,
              "seed": 311038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411038,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411038,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411038,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311038,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411039,
              "fourth_moment": 1.6689864448832719,
              "independent_fourth_moment": 1.433543521094004,
              "particles": 64,
              "seed": 311039,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.171875,
              "energy": 0.25,
              "equilibrium_seed": 411039,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.421875,
              "energy": 0.75,
              "equilibrium_seed": 411039,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.671875,
              "energy": 1.5,
              "equilibrium_seed": 411039,
              "independent_cdf": 0.546875,
              "particles": 64,
              "seed": 311039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411039,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311039,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411040,
              "fourth_moment": 3.6750133479372744,
              "independent_fourth_moment": 3.9411189187810125,
              "particles": 64,
              "seed": 311040,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411040,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 411040,
              "independent_cdf": 0.265625,
              "particles": 64,
              "seed": 311040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6875,
              "energy": 1.5,
              "equilibrium_seed": 411040,
              "independent_cdf": 0.546875,
              "particles": 64,
              "seed": 311040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 411040,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311040,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411041,
              "fourth_moment": 2.6415553448751647,
              "independent_fourth_moment": 2.011868826987815,
              "particles": 64,
              "seed": 311041,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411041,
              "independent_cdf": 0.125,
              "particles": 64,
              "seed": 311041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411041,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411041,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411041,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311041,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411042,
              "fourth_moment": 2.4808097884730014,
              "independent_fourth_moment": 2.7974111084101847,
              "particles": 64,
              "seed": 311042,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 411042,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411042,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.53125,
              "energy": 1.5,
              "equilibrium_seed": 411042,
              "independent_cdf": 0.671875,
              "particles": 64,
              "seed": 311042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411042,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311042,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411043,
              "fourth_moment": 5.628044542530116,
              "independent_fourth_moment": 4.483539661254476,
              "particles": 64,
              "seed": 311043,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411043,
              "independent_cdf": 0.03125,
              "particles": 64,
              "seed": 311043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411043,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.640625,
              "energy": 1.5,
              "equilibrium_seed": 411043,
              "independent_cdf": 0.671875,
              "particles": 64,
              "seed": 311043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411043,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311043,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411044,
              "fourth_moment": 3.0500567049309346,
              "independent_fourth_moment": 3.128013244944081,
              "particles": 64,
              "seed": 311044,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.140625,
              "energy": 0.25,
              "equilibrium_seed": 411044,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411044,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411044,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411044,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311044,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411045,
              "fourth_moment": 1.9252040478612713,
              "independent_fourth_moment": 1.2068777015889667,
              "particles": 64,
              "seed": 311045,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411045,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411045,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.53125,
              "energy": 1.5,
              "equilibrium_seed": 411045,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411045,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311045,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411046,
              "fourth_moment": 2.601101795257648,
              "independent_fourth_moment": 4.724415325336345,
              "particles": 64,
              "seed": 311046,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411046,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411046,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411046,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411046,
              "independent_cdf": 0.828125,
              "particles": 64,
              "seed": 311046,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411047,
              "fourth_moment": 3.888727704104208,
              "independent_fourth_moment": 1.837403561210321,
              "particles": 64,
              "seed": 311047,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411047,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411047,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411047,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411047,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311047,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411048,
              "fourth_moment": 4.072434855466939,
              "independent_fourth_moment": 2.9246186224118946,
              "particles": 64,
              "seed": 311048,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411048,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411048,
              "independent_cdf": 0.390625,
              "particles": 64,
              "seed": 311048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411048,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411048,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311048,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411049,
              "fourth_moment": 1.602505764584303,
              "independent_fourth_moment": 3.7814950069112596,
              "particles": 64,
              "seed": 311049,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411049,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 411049,
              "independent_cdf": 0.359375,
              "particles": 64,
              "seed": 311049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411049,
              "independent_cdf": 0.640625,
              "particles": 64,
              "seed": 311049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411049,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311049,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411050,
              "fourth_moment": 2.5756711557548075,
              "independent_fourth_moment": 3.58570923577222,
              "particles": 64,
              "seed": 311050,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411050,
              "independent_cdf": 0.15625,
              "particles": 64,
              "seed": 311050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.40625,
              "energy": 0.75,
              "equilibrium_seed": 411050,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411050,
              "independent_cdf": 0.53125,
              "particles": 64,
              "seed": 311050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411050,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311050,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411051,
              "fourth_moment": 2.802988699895638,
              "independent_fourth_moment": 3.2110888630252123,
              "particles": 64,
              "seed": 311051,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411051,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411051,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411051,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411051,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311051,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411052,
              "fourth_moment": 1.2397499588324798,
              "independent_fourth_moment": 2.017087991093634,
              "particles": 64,
              "seed": 311052,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 411052,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.34375,
              "energy": 0.75,
              "equilibrium_seed": 411052,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411052,
              "independent_cdf": 0.640625,
              "particles": 64,
              "seed": 311052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411052,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311052,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411053,
              "fourth_moment": 3.5153245759193528,
              "independent_fourth_moment": 3.167140038443063,
              "particles": 64,
              "seed": 311053,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411053,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 411053,
              "independent_cdf": 0.28125,
              "particles": 64,
              "seed": 311053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411053,
              "independent_cdf": 0.640625,
              "particles": 64,
              "seed": 311053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411053,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311053,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411054,
              "fourth_moment": 2.724776425727617,
              "independent_fourth_moment": 2.4412825979331148,
              "particles": 64,
              "seed": 311054,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411054,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.1875,
              "energy": 0.75,
              "equilibrium_seed": 411054,
              "independent_cdf": 0.265625,
              "particles": 64,
              "seed": 311054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411054,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 411054,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311054,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411055,
              "fourth_moment": 1.4181941300958758,
              "independent_fourth_moment": 2.9807805029444436,
              "particles": 64,
              "seed": 311055,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411055,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411055,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.640625,
              "energy": 1.5,
              "equilibrium_seed": 411055,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 411055,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311055,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411056,
              "fourth_moment": 3.0015756126854916,
              "independent_fourth_moment": 4.838838483799291,
              "particles": 64,
              "seed": 311056,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411056,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 411056,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.546875,
              "energy": 1.5,
              "equilibrium_seed": 411056,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411056,
              "independent_cdf": 0.90625,
              "particles": 64,
              "seed": 311056,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411057,
              "fourth_moment": 2.42429211417074,
              "independent_fourth_moment": 3.3308410512129787,
              "particles": 64,
              "seed": 311057,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411057,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 411057,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.53125,
              "energy": 1.5,
              "equilibrium_seed": 411057,
              "independent_cdf": 0.578125,
              "particles": 64,
              "seed": 311057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411057,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311057,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411058,
              "fourth_moment": 2.567387193121689,
              "independent_fourth_moment": 2.7864240917483367,
              "particles": 64,
              "seed": 311058,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 411058,
              "independent_cdf": 0.109375,
              "particles": 64,
              "seed": 311058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 411058,
              "independent_cdf": 0.296875,
              "particles": 64,
              "seed": 311058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 411058,
              "independent_cdf": 0.609375,
              "particles": 64,
              "seed": 311058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411058,
              "independent_cdf": 0.84375,
              "particles": 64,
              "seed": 311058,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411059,
              "fourth_moment": 3.7672018154545883,
              "independent_fourth_moment": 3.874075287694171,
              "particles": 64,
              "seed": 311059,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411059,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 411059,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 411059,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 411059,
              "independent_cdf": 0.890625,
              "particles": 64,
              "seed": 311059,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411060,
              "fourth_moment": 2.7694456116666295,
              "independent_fourth_moment": 3.8935139924522435,
              "particles": 64,
              "seed": 311060,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.046875,
              "energy": 0.25,
              "equilibrium_seed": 411060,
              "independent_cdf": 0.09375,
              "particles": 64,
              "seed": 311060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.265625,
              "energy": 0.75,
              "equilibrium_seed": 411060,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 411060,
              "independent_cdf": 0.5625,
              "particles": 64,
              "seed": 311060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411060,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311060,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411061,
              "fourth_moment": 1.3903480069994556,
              "independent_fourth_moment": 2.7404741392735845,
              "particles": 64,
              "seed": 311061,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0625,
              "energy": 0.25,
              "equilibrium_seed": 411061,
              "independent_cdf": 0.078125,
              "particles": 64,
              "seed": 311061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.25,
              "energy": 0.75,
              "equilibrium_seed": 411061,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411061,
              "independent_cdf": 0.546875,
              "particles": 64,
              "seed": 311061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.921875,
              "energy": 3.0,
              "equilibrium_seed": 411061,
              "independent_cdf": 0.875,
              "particles": 64,
              "seed": 311061,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411062,
              "fourth_moment": 2.7313002650362552,
              "independent_fourth_moment": 3.1511602795586793,
              "particles": 64,
              "seed": 311062,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 411062,
              "independent_cdf": 0.140625,
              "particles": 64,
              "seed": 311062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.375,
              "energy": 0.75,
              "equilibrium_seed": 411062,
              "independent_cdf": 0.34375,
              "particles": 64,
              "seed": 311062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 411062,
              "independent_cdf": 0.65625,
              "particles": 64,
              "seed": 311062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.84375,
              "energy": 3.0,
              "equilibrium_seed": 411062,
              "independent_cdf": 0.859375,
              "particles": 64,
              "seed": 311062,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 411063,
              "fourth_moment": 1.6145041662586963,
              "independent_fourth_moment": 2.8311241387967883,
              "particles": 64,
              "seed": 311063,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 411063,
              "independent_cdf": 0.0625,
              "particles": 64,
              "seed": 311063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 411063,
              "independent_cdf": 0.328125,
              "particles": 64,
              "seed": 311063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5625,
              "energy": 1.5,
              "equilibrium_seed": 411063,
              "independent_cdf": 0.59375,
              "particles": 64,
              "seed": 311063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 411063,
              "independent_cdf": 0.921875,
              "particles": 64,
              "seed": 311063,
              "series": "cdf-seed"
            },
            {
              "energy": 0.25,
              "exact_finite_n": 0.07980045998216019,
              "independent_mean": 0.08154296875,
              "independent_standard_error": 0.003382352343411978,
              "maxwell_limit": 0.08110858834532418,
              "mean": 0.07958984375,
              "particles": 64,
              "replicate_rmse": 0.02906477911414579,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.003661721829692285
            },
            {
              "energy": 0.75,
              "exact_finite_n": 0.31450677867861515,
              "independent_mean": 0.32080078125,
              "independent_standard_error": 0.00556760268922753,
              "maxwell_limit": 0.31772966966378746,
              "mean": 0.307861328125,
              "particles": 64,
              "replicate_rmse": 0.052876551026007766,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.00660899775720115
            },
            {
              "energy": 1.5,
              "exact_finite_n": 0.6059067980852246,
              "independent_mean": 0.60302734375,
              "independent_standard_error": 0.004452705501639952,
              "maxwell_limit": 0.6083748237289109,
              "mean": 0.60595703125,
              "particles": 64,
              "replicate_rmse": 0.04229488293363473,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.005328650621351427
            },
            {
              "energy": 3.0,
              "exact_finite_n": 0.8891932321107909,
              "independent_mean": 0.886474609375,
              "independent_standard_error": 0.003250409176212457,
              "maxwell_limit": 0.8883897749052875,
              "mean": 0.890869140625,
              "particles": 64,
              "replicate_rmse": 0.02787709829995041,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.003505831740810531
            },
            {
              "exact_finite_n": 2.968586387434555,
              "independent_mean": 2.849625908343725,
              "independent_standard_error": 0.11566786212251137,
              "maxwell_limit": 3.0,
              "mean": 2.8345831916278317,
              "particles": 64,
              "seeds": 64,
              "series": "fourth-moment",
              "standard_error": 0.12050140493926327
            },
            {
              "expected": 3.0,
              "mean": 2.9999999999999996,
              "particles": 64,
              "round": 0,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.0
            },
            {
              "expected": 1.476190476190476,
              "mean": 1.5380648823515195,
              "particles": 64,
              "round": 1,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.03735822110985602
            },
            {
              "expected": 0.7263794406651549,
              "mean": 0.7345859334242925,
              "particles": 64,
              "round": 2,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.027190754705213958
            },
            {
              "expected": 0.3574248041368222,
              "mean": 0.3398638777464329,
              "particles": 64,
              "round": 3,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.02569013018432769
            },
            {
              "expected": 0.17587569727367441,
              "mean": 0.14706906731117775,
              "particles": 64,
              "round": 4,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.026277196845429722
            },
            {
              "expected": 0.08654200976958581,
              "mean": 0.12041808496163706,
              "particles": 64,
              "round": 5,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.027205974152676393
            },
            {
              "expected": 0.042584163537415246,
              "mean": 0.013566152886436656,
              "particles": 64,
              "round": 6,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.02563959225082297
            },
            {
              "equilibrium_seed": 412000,
              "fourth_moment": 2.61275720932791,
              "independent_fourth_moment": 2.6430210171131794,
              "particles": 256,
              "seed": 312000,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412000,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.31640625,
              "energy": 0.75,
              "equilibrium_seed": 412000,
              "independent_cdf": 0.28125,
              "particles": 256,
              "seed": 312000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6015625,
              "energy": 1.5,
              "equilibrium_seed": 412000,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312000,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412000,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312000,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412001,
              "fourth_moment": 2.709782133077658,
              "independent_fourth_moment": 2.1864746188583144,
              "particles": 256,
              "seed": 312001,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412001,
              "independent_cdf": 0.06640625,
              "particles": 256,
              "seed": 312001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3046875,
              "energy": 0.75,
              "equilibrium_seed": 412001,
              "independent_cdf": 0.31640625,
              "particles": 256,
              "seed": 312001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6015625,
              "energy": 1.5,
              "equilibrium_seed": 412001,
              "independent_cdf": 0.578125,
              "particles": 256,
              "seed": 312001,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412001,
              "independent_cdf": 0.90234375,
              "particles": 256,
              "seed": 312001,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412002,
              "fourth_moment": 3.028446286781719,
              "independent_fourth_moment": 3.024423651598376,
              "particles": 256,
              "seed": 312002,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0703125,
              "energy": 0.25,
              "equilibrium_seed": 412002,
              "independent_cdf": 0.0859375,
              "particles": 256,
              "seed": 312002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.2890625,
              "energy": 0.75,
              "equilibrium_seed": 412002,
              "independent_cdf": 0.296875,
              "particles": 256,
              "seed": 312002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6171875,
              "energy": 1.5,
              "equilibrium_seed": 412002,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312002,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8828125,
              "energy": 3.0,
              "equilibrium_seed": 412002,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312002,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412003,
              "fourth_moment": 3.5306859921342437,
              "independent_fourth_moment": 3.473264560857652,
              "particles": 256,
              "seed": 312003,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09375,
              "energy": 0.25,
              "equilibrium_seed": 412003,
              "independent_cdf": 0.078125,
              "particles": 256,
              "seed": 312003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.31640625,
              "energy": 0.75,
              "equilibrium_seed": 412003,
              "independent_cdf": 0.3359375,
              "particles": 256,
              "seed": 312003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412003,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312003,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412003,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312003,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412004,
              "fourth_moment": 2.9525751956806405,
              "independent_fourth_moment": 3.496549577284565,
              "particles": 256,
              "seed": 312004,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09765625,
              "energy": 0.25,
              "equilibrium_seed": 412004,
              "independent_cdf": 0.09765625,
              "particles": 256,
              "seed": 312004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3359375,
              "energy": 0.75,
              "equilibrium_seed": 412004,
              "independent_cdf": 0.3359375,
              "particles": 256,
              "seed": 312004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412004,
              "independent_cdf": 0.609375,
              "particles": 256,
              "seed": 312004,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412004,
              "independent_cdf": 0.89453125,
              "particles": 256,
              "seed": 312004,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412005,
              "fourth_moment": 3.385076658003074,
              "independent_fourth_moment": 2.048441358293327,
              "particles": 256,
              "seed": 312005,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.125,
              "energy": 0.25,
              "equilibrium_seed": 412005,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.32421875,
              "energy": 0.75,
              "equilibrium_seed": 412005,
              "independent_cdf": 0.32421875,
              "particles": 256,
              "seed": 312005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412005,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312005,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412005,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312005,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412006,
              "fourth_moment": 2.893629749573212,
              "independent_fourth_moment": 4.100605841667609,
              "particles": 256,
              "seed": 312006,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0703125,
              "energy": 0.25,
              "equilibrium_seed": 412006,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 412006,
              "independent_cdf": 0.30078125,
              "particles": 256,
              "seed": 312006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.57421875,
              "energy": 1.5,
              "equilibrium_seed": 412006,
              "independent_cdf": 0.60546875,
              "particles": 256,
              "seed": 312006,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9140625,
              "energy": 3.0,
              "equilibrium_seed": 412006,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312006,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412007,
              "fourth_moment": 2.8800265831154404,
              "independent_fourth_moment": 3.1356150692643237,
              "particles": 256,
              "seed": 312007,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0859375,
              "energy": 0.25,
              "equilibrium_seed": 412007,
              "independent_cdf": 0.04296875,
              "particles": 256,
              "seed": 312007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3203125,
              "energy": 0.75,
              "equilibrium_seed": 412007,
              "independent_cdf": 0.3203125,
              "particles": 256,
              "seed": 312007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412007,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312007,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412007,
              "independent_cdf": 0.8984375,
              "particles": 256,
              "seed": 312007,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412008,
              "fourth_moment": 3.342565601930689,
              "independent_fourth_moment": 2.871564778864773,
              "particles": 256,
              "seed": 312008,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.05859375,
              "energy": 0.25,
              "equilibrium_seed": 412008,
              "independent_cdf": 0.0859375,
              "particles": 256,
              "seed": 312008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30078125,
              "energy": 0.75,
              "equilibrium_seed": 412008,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412008,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312008,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90625,
              "energy": 3.0,
              "equilibrium_seed": 412008,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312008,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412009,
              "fourth_moment": 2.4911456025150382,
              "independent_fourth_moment": 2.707626324138428,
              "particles": 256,
              "seed": 312009,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412009,
              "independent_cdf": 0.0625,
              "particles": 256,
              "seed": 312009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3359375,
              "energy": 0.75,
              "equilibrium_seed": 412009,
              "independent_cdf": 0.3046875,
              "particles": 256,
              "seed": 312009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6171875,
              "energy": 1.5,
              "equilibrium_seed": 412009,
              "independent_cdf": 0.60546875,
              "particles": 256,
              "seed": 312009,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8984375,
              "energy": 3.0,
              "equilibrium_seed": 412009,
              "independent_cdf": 0.9140625,
              "particles": 256,
              "seed": 312009,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412010,
              "fourth_moment": 3.2468634859274887,
              "independent_fourth_moment": 2.6507712449303864,
              "particles": 256,
              "seed": 312010,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 412010,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.32421875,
              "energy": 0.75,
              "equilibrium_seed": 412010,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 412010,
              "independent_cdf": 0.59375,
              "particles": 256,
              "seed": 312010,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412010,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312010,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412011,
              "fourth_moment": 2.6649919298613116,
              "independent_fourth_moment": 1.9788749781713573,
              "particles": 256,
              "seed": 312011,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1015625,
              "energy": 0.25,
              "equilibrium_seed": 412011,
              "independent_cdf": 0.04296875,
              "particles": 256,
              "seed": 312011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3359375,
              "energy": 0.75,
              "equilibrium_seed": 412011,
              "independent_cdf": 0.3203125,
              "particles": 256,
              "seed": 312011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.58203125,
              "energy": 1.5,
              "equilibrium_seed": 412011,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312011,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412011,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312011,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412012,
              "fourth_moment": 2.270250480408524,
              "independent_fourth_moment": 2.934998294770999,
              "particles": 256,
              "seed": 312012,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.05859375,
              "energy": 0.25,
              "equilibrium_seed": 412012,
              "independent_cdf": 0.10546875,
              "particles": 256,
              "seed": 312012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.33984375,
              "energy": 0.75,
              "equilibrium_seed": 412012,
              "independent_cdf": 0.31640625,
              "particles": 256,
              "seed": 312012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412012,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312012,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412012,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312012,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412013,
              "fourth_moment": 1.8850950353575617,
              "independent_fourth_moment": 2.579621232011427,
              "particles": 256,
              "seed": 312013,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0859375,
              "energy": 0.25,
              "equilibrium_seed": 412013,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.2890625,
              "energy": 0.75,
              "equilibrium_seed": 412013,
              "independent_cdf": 0.328125,
              "particles": 256,
              "seed": 312013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412013,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312013,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8984375,
              "energy": 3.0,
              "equilibrium_seed": 412013,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312013,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412014,
              "fourth_moment": 2.4570309189606956,
              "independent_fourth_moment": 3.629733310821065,
              "particles": 256,
              "seed": 312014,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412014,
              "independent_cdf": 0.09375,
              "particles": 256,
              "seed": 312014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.359375,
              "energy": 0.75,
              "equilibrium_seed": 412014,
              "independent_cdf": 0.328125,
              "particles": 256,
              "seed": 312014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.62109375,
              "energy": 1.5,
              "equilibrium_seed": 412014,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312014,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412014,
              "independent_cdf": 0.90625,
              "particles": 256,
              "seed": 312014,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412015,
              "fourth_moment": 2.614823926528885,
              "independent_fourth_moment": 3.3808263367420768,
              "particles": 256,
              "seed": 312015,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412015,
              "independent_cdf": 0.06640625,
              "particles": 256,
              "seed": 312015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.29296875,
              "energy": 0.75,
              "equilibrium_seed": 412015,
              "independent_cdf": 0.33984375,
              "particles": 256,
              "seed": 312015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412015,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312015,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412015,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312015,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412016,
              "fourth_moment": 2.9093454138050783,
              "independent_fourth_moment": 3.1250811620361016,
              "particles": 256,
              "seed": 312016,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0546875,
              "energy": 0.25,
              "equilibrium_seed": 412016,
              "independent_cdf": 0.09375,
              "particles": 256,
              "seed": 312016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28125,
              "energy": 0.75,
              "equilibrium_seed": 412016,
              "independent_cdf": 0.3515625,
              "particles": 256,
              "seed": 312016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412016,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312016,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8984375,
              "energy": 3.0,
              "equilibrium_seed": 412016,
              "independent_cdf": 0.8984375,
              "particles": 256,
              "seed": 312016,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412017,
              "fourth_moment": 2.723673612910516,
              "independent_fourth_moment": 2.4878587917368913,
              "particles": 256,
              "seed": 312017,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 412017,
              "independent_cdf": 0.06640625,
              "particles": 256,
              "seed": 312017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 412017,
              "independent_cdf": 0.33984375,
              "particles": 256,
              "seed": 312017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6015625,
              "energy": 1.5,
              "equilibrium_seed": 412017,
              "independent_cdf": 0.58203125,
              "particles": 256,
              "seed": 312017,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87109375,
              "energy": 3.0,
              "equilibrium_seed": 412017,
              "independent_cdf": 0.8984375,
              "particles": 256,
              "seed": 312017,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412018,
              "fourth_moment": 2.9903618445937963,
              "independent_fourth_moment": 2.741400128097637,
              "particles": 256,
              "seed": 312018,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09765625,
              "energy": 0.25,
              "equilibrium_seed": 412018,
              "independent_cdf": 0.0625,
              "particles": 256,
              "seed": 312018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3046875,
              "energy": 0.75,
              "equilibrium_seed": 412018,
              "independent_cdf": 0.3359375,
              "particles": 256,
              "seed": 312018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 412018,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312018,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 412018,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312018,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412019,
              "fourth_moment": 2.6998749083711866,
              "independent_fourth_moment": 2.937401821335439,
              "particles": 256,
              "seed": 312019,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0859375,
              "energy": 0.25,
              "equilibrium_seed": 412019,
              "independent_cdf": 0.09375,
              "particles": 256,
              "seed": 312019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 412019,
              "independent_cdf": 0.34375,
              "particles": 256,
              "seed": 312019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412019,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312019,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412019,
              "independent_cdf": 0.875,
              "particles": 256,
              "seed": 312019,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412020,
              "fourth_moment": 2.786290079203563,
              "independent_fourth_moment": 2.8902291591028835,
              "particles": 256,
              "seed": 312020,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1015625,
              "energy": 0.25,
              "equilibrium_seed": 412020,
              "independent_cdf": 0.1015625,
              "particles": 256,
              "seed": 312020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3203125,
              "energy": 0.75,
              "equilibrium_seed": 412020,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5703125,
              "energy": 1.5,
              "equilibrium_seed": 412020,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312020,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 412020,
              "independent_cdf": 0.89453125,
              "particles": 256,
              "seed": 312020,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412021,
              "fourth_moment": 2.871878074653625,
              "independent_fourth_moment": 3.2045108144421484,
              "particles": 256,
              "seed": 312021,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412021,
              "independent_cdf": 0.04296875,
              "particles": 256,
              "seed": 312021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 412021,
              "independent_cdf": 0.30078125,
              "particles": 256,
              "seed": 312021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412021,
              "independent_cdf": 0.625,
              "particles": 256,
              "seed": 312021,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412021,
              "independent_cdf": 0.90234375,
              "particles": 256,
              "seed": 312021,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412022,
              "fourth_moment": 4.1543867920862825,
              "independent_fourth_moment": 3.597765275863201,
              "particles": 256,
              "seed": 312022,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08203125,
              "energy": 0.25,
              "equilibrium_seed": 412022,
              "independent_cdf": 0.10546875,
              "particles": 256,
              "seed": 312022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30859375,
              "energy": 0.75,
              "equilibrium_seed": 412022,
              "independent_cdf": 0.34765625,
              "particles": 256,
              "seed": 312022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6015625,
              "energy": 1.5,
              "equilibrium_seed": 412022,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312022,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8828125,
              "energy": 3.0,
              "equilibrium_seed": 412022,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312022,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412023,
              "fourth_moment": 4.112929382092678,
              "independent_fourth_moment": 2.7147861089323935,
              "particles": 256,
              "seed": 312023,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08984375,
              "energy": 0.25,
              "equilibrium_seed": 412023,
              "independent_cdf": 0.06640625,
              "particles": 256,
              "seed": 312023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 412023,
              "independent_cdf": 0.3203125,
              "particles": 256,
              "seed": 312023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412023,
              "independent_cdf": 0.59765625,
              "particles": 256,
              "seed": 312023,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412023,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312023,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412024,
              "fourth_moment": 2.881732882363715,
              "independent_fourth_moment": 2.6203463758777192,
              "particles": 256,
              "seed": 312024,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412024,
              "independent_cdf": 0.0546875,
              "particles": 256,
              "seed": 312024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.32421875,
              "energy": 0.75,
              "equilibrium_seed": 412024,
              "independent_cdf": 0.30078125,
              "particles": 256,
              "seed": 312024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412024,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312024,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412024,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312024,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412025,
              "fourth_moment": 2.4532600726297513,
              "independent_fourth_moment": 4.123408535699921,
              "particles": 256,
              "seed": 312025,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09765625,
              "energy": 0.25,
              "equilibrium_seed": 412025,
              "independent_cdf": 0.0703125,
              "particles": 256,
              "seed": 312025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 412025,
              "independent_cdf": 0.328125,
              "particles": 256,
              "seed": 312025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412025,
              "independent_cdf": 0.609375,
              "particles": 256,
              "seed": 312025,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90234375,
              "energy": 3.0,
              "equilibrium_seed": 412025,
              "independent_cdf": 0.90234375,
              "particles": 256,
              "seed": 312025,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412026,
              "fourth_moment": 2.382005012098638,
              "independent_fourth_moment": 3.006348666010708,
              "particles": 256,
              "seed": 312026,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08203125,
              "energy": 0.25,
              "equilibrium_seed": 412026,
              "independent_cdf": 0.05859375,
              "particles": 256,
              "seed": 312026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28515625,
              "energy": 0.75,
              "equilibrium_seed": 412026,
              "independent_cdf": 0.29296875,
              "particles": 256,
              "seed": 312026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.60546875,
              "energy": 1.5,
              "equilibrium_seed": 412026,
              "independent_cdf": 0.59375,
              "particles": 256,
              "seed": 312026,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412026,
              "independent_cdf": 0.90625,
              "particles": 256,
              "seed": 312026,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412027,
              "fourth_moment": 2.501433747554195,
              "independent_fourth_moment": 3.2814191500022467,
              "particles": 256,
              "seed": 312027,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412027,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 412027,
              "independent_cdf": 0.3359375,
              "particles": 256,
              "seed": 312027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 412027,
              "independent_cdf": 0.61328125,
              "particles": 256,
              "seed": 312027,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 412027,
              "independent_cdf": 0.87109375,
              "particles": 256,
              "seed": 312027,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412028,
              "fourth_moment": 3.004242337973605,
              "independent_fourth_moment": 2.3363216203808186,
              "particles": 256,
              "seed": 312028,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0703125,
              "energy": 0.25,
              "equilibrium_seed": 412028,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30078125,
              "energy": 0.75,
              "equilibrium_seed": 412028,
              "independent_cdf": 0.30078125,
              "particles": 256,
              "seed": 312028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6171875,
              "energy": 1.5,
              "equilibrium_seed": 412028,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312028,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8828125,
              "energy": 3.0,
              "equilibrium_seed": 412028,
              "independent_cdf": 0.8984375,
              "particles": 256,
              "seed": 312028,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412029,
              "fourth_moment": 3.746181237499619,
              "independent_fourth_moment": 3.2293668388414254,
              "particles": 256,
              "seed": 312029,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0390625,
              "energy": 0.25,
              "equilibrium_seed": 412029,
              "independent_cdf": 0.0625,
              "particles": 256,
              "seed": 312029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 412029,
              "independent_cdf": 0.31640625,
              "particles": 256,
              "seed": 312029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.62109375,
              "energy": 1.5,
              "equilibrium_seed": 412029,
              "independent_cdf": 0.62890625,
              "particles": 256,
              "seed": 312029,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.91015625,
              "energy": 3.0,
              "equilibrium_seed": 412029,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312029,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412030,
              "fourth_moment": 2.6419181270684473,
              "independent_fourth_moment": 4.0354929692951185,
              "particles": 256,
              "seed": 312030,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08203125,
              "energy": 0.25,
              "equilibrium_seed": 412030,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28515625,
              "energy": 0.75,
              "equilibrium_seed": 412030,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 412030,
              "independent_cdf": 0.61328125,
              "particles": 256,
              "seed": 312030,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412030,
              "independent_cdf": 0.87109375,
              "particles": 256,
              "seed": 312030,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412031,
              "fourth_moment": 3.549588417323856,
              "independent_fourth_moment": 3.5118920651950085,
              "particles": 256,
              "seed": 312031,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412031,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3359375,
              "energy": 0.75,
              "equilibrium_seed": 412031,
              "independent_cdf": 0.28125,
              "particles": 256,
              "seed": 312031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 412031,
              "independent_cdf": 0.56640625,
              "particles": 256,
              "seed": 312031,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8828125,
              "energy": 3.0,
              "equilibrium_seed": 412031,
              "independent_cdf": 0.921875,
              "particles": 256,
              "seed": 312031,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412032,
              "fourth_moment": 2.76019185310146,
              "independent_fourth_moment": 2.7422576029682606,
              "particles": 256,
              "seed": 312032,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412032,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.33203125,
              "energy": 0.75,
              "equilibrium_seed": 412032,
              "independent_cdf": 0.28515625,
              "particles": 256,
              "seed": 312032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5859375,
              "energy": 1.5,
              "equilibrium_seed": 412032,
              "independent_cdf": 0.63671875,
              "particles": 256,
              "seed": 312032,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412032,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312032,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412033,
              "fourth_moment": 3.3629719952458963,
              "independent_fourth_moment": 3.181614348232668,
              "particles": 256,
              "seed": 312033,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1015625,
              "energy": 0.25,
              "equilibrium_seed": 412033,
              "independent_cdf": 0.109375,
              "particles": 256,
              "seed": 312033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.36328125,
              "energy": 0.75,
              "equilibrium_seed": 412033,
              "independent_cdf": 0.32421875,
              "particles": 256,
              "seed": 312033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412033,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312033,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412033,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312033,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412034,
              "fourth_moment": 3.5350636058556697,
              "independent_fourth_moment": 3.128037898590456,
              "particles": 256,
              "seed": 312034,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412034,
              "independent_cdf": 0.0703125,
              "particles": 256,
              "seed": 312034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.33203125,
              "energy": 0.75,
              "equilibrium_seed": 412034,
              "independent_cdf": 0.33984375,
              "particles": 256,
              "seed": 312034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.62109375,
              "energy": 1.5,
              "equilibrium_seed": 412034,
              "independent_cdf": 0.6171875,
              "particles": 256,
              "seed": 312034,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412034,
              "independent_cdf": 0.875,
              "particles": 256,
              "seed": 312034,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412035,
              "fourth_moment": 3.255033977275408,
              "independent_fourth_moment": 2.288644694488299,
              "particles": 256,
              "seed": 312035,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.11328125,
              "energy": 0.25,
              "equilibrium_seed": 412035,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30859375,
              "energy": 0.75,
              "equilibrium_seed": 412035,
              "independent_cdf": 0.3203125,
              "particles": 256,
              "seed": 312035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.609375,
              "energy": 1.5,
              "equilibrium_seed": 412035,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312035,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 412035,
              "independent_cdf": 0.90234375,
              "particles": 256,
              "seed": 312035,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412036,
              "fourth_moment": 2.998989849172559,
              "independent_fourth_moment": 3.1134315652652518,
              "particles": 256,
              "seed": 312036,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.09765625,
              "energy": 0.25,
              "equilibrium_seed": 412036,
              "independent_cdf": 0.05859375,
              "particles": 256,
              "seed": 312036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.28515625,
              "energy": 0.75,
              "equilibrium_seed": 412036,
              "independent_cdf": 0.31640625,
              "particles": 256,
              "seed": 312036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 412036,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312036,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9140625,
              "energy": 3.0,
              "equilibrium_seed": 412036,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312036,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412037,
              "fourth_moment": 3.0714065681687286,
              "independent_fourth_moment": 2.2967150491397916,
              "particles": 256,
              "seed": 312037,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08984375,
              "energy": 0.25,
              "equilibrium_seed": 412037,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3125,
              "energy": 0.75,
              "equilibrium_seed": 412037,
              "independent_cdf": 0.28125,
              "particles": 256,
              "seed": 312037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6015625,
              "energy": 1.5,
              "equilibrium_seed": 412037,
              "independent_cdf": 0.59765625,
              "particles": 256,
              "seed": 312037,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412037,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312037,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412038,
              "fourth_moment": 2.8477941675562906,
              "independent_fourth_moment": 2.698903783916089,
              "particles": 256,
              "seed": 312038,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.109375,
              "energy": 0.25,
              "equilibrium_seed": 412038,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3359375,
              "energy": 0.75,
              "equilibrium_seed": 412038,
              "independent_cdf": 0.33203125,
              "particles": 256,
              "seed": 312038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.62109375,
              "energy": 1.5,
              "equilibrium_seed": 412038,
              "independent_cdf": 0.60546875,
              "particles": 256,
              "seed": 312038,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412038,
              "independent_cdf": 0.875,
              "particles": 256,
              "seed": 312038,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412039,
              "fourth_moment": 3.3842183611087258,
              "independent_fourth_moment": 2.450077422187605,
              "particles": 256,
              "seed": 312039,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08984375,
              "energy": 0.25,
              "equilibrium_seed": 412039,
              "independent_cdf": 0.078125,
              "particles": 256,
              "seed": 312039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3359375,
              "energy": 0.75,
              "equilibrium_seed": 412039,
              "independent_cdf": 0.30078125,
              "particles": 256,
              "seed": 312039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.57421875,
              "energy": 1.5,
              "equilibrium_seed": 412039,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312039,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.91796875,
              "energy": 3.0,
              "equilibrium_seed": 412039,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312039,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412040,
              "fourth_moment": 2.2660435749048156,
              "independent_fourth_moment": 2.7225134154714343,
              "particles": 256,
              "seed": 312040,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0859375,
              "energy": 0.25,
              "equilibrium_seed": 412040,
              "independent_cdf": 0.0703125,
              "particles": 256,
              "seed": 312040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.27734375,
              "energy": 0.75,
              "equilibrium_seed": 412040,
              "independent_cdf": 0.2578125,
              "particles": 256,
              "seed": 312040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.64453125,
              "energy": 1.5,
              "equilibrium_seed": 412040,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312040,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8671875,
              "energy": 3.0,
              "equilibrium_seed": 412040,
              "independent_cdf": 0.8984375,
              "particles": 256,
              "seed": 312040,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412041,
              "fourth_moment": 3.306570713767556,
              "independent_fourth_moment": 3.9109218756500796,
              "particles": 256,
              "seed": 312041,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08984375,
              "energy": 0.25,
              "equilibrium_seed": 412041,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30078125,
              "energy": 0.75,
              "equilibrium_seed": 412041,
              "independent_cdf": 0.296875,
              "particles": 256,
              "seed": 312041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412041,
              "independent_cdf": 0.65625,
              "particles": 256,
              "seed": 312041,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412041,
              "independent_cdf": 0.89453125,
              "particles": 256,
              "seed": 312041,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412042,
              "fourth_moment": 2.0034899049658392,
              "independent_fourth_moment": 3.1352803989978675,
              "particles": 256,
              "seed": 312042,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0546875,
              "energy": 0.25,
              "equilibrium_seed": 412042,
              "independent_cdf": 0.078125,
              "particles": 256,
              "seed": 312042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 412042,
              "independent_cdf": 0.33984375,
              "particles": 256,
              "seed": 312042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5859375,
              "energy": 1.5,
              "equilibrium_seed": 412042,
              "independent_cdf": 0.5859375,
              "particles": 256,
              "seed": 312042,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9375,
              "energy": 3.0,
              "equilibrium_seed": 412042,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312042,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412043,
              "fourth_moment": 2.889354884981155,
              "independent_fourth_moment": 2.5400183422461247,
              "particles": 256,
              "seed": 312043,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.10546875,
              "energy": 0.25,
              "equilibrium_seed": 412043,
              "independent_cdf": 0.1015625,
              "particles": 256,
              "seed": 312043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3203125,
              "energy": 0.75,
              "equilibrium_seed": 412043,
              "independent_cdf": 0.296875,
              "particles": 256,
              "seed": 312043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 412043,
              "independent_cdf": 0.625,
              "particles": 256,
              "seed": 312043,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87109375,
              "energy": 3.0,
              "equilibrium_seed": 412043,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312043,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412044,
              "fourth_moment": 2.6780583939903666,
              "independent_fourth_moment": 2.644008276390707,
              "particles": 256,
              "seed": 312044,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.05859375,
              "energy": 0.25,
              "equilibrium_seed": 412044,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3203125,
              "energy": 0.75,
              "equilibrium_seed": 412044,
              "independent_cdf": 0.34375,
              "particles": 256,
              "seed": 312044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412044,
              "independent_cdf": 0.578125,
              "particles": 256,
              "seed": 312044,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412044,
              "independent_cdf": 0.90234375,
              "particles": 256,
              "seed": 312044,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412045,
              "fourth_moment": 2.307573991343324,
              "independent_fourth_moment": 2.9547221203569585,
              "particles": 256,
              "seed": 312045,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412045,
              "independent_cdf": 0.0859375,
              "particles": 256,
              "seed": 312045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.296875,
              "energy": 0.75,
              "equilibrium_seed": 412045,
              "independent_cdf": 0.31640625,
              "particles": 256,
              "seed": 312045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.578125,
              "energy": 1.5,
              "equilibrium_seed": 412045,
              "independent_cdf": 0.62890625,
              "particles": 256,
              "seed": 312045,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412045,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312045,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412046,
              "fourth_moment": 2.586071553757586,
              "independent_fourth_moment": 2.8292776539147075,
              "particles": 256,
              "seed": 312046,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.10546875,
              "energy": 0.25,
              "equilibrium_seed": 412046,
              "independent_cdf": 0.0859375,
              "particles": 256,
              "seed": 312046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30859375,
              "energy": 0.75,
              "equilibrium_seed": 412046,
              "independent_cdf": 0.26953125,
              "particles": 256,
              "seed": 312046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.62890625,
              "energy": 1.5,
              "equilibrium_seed": 412046,
              "independent_cdf": 0.609375,
              "particles": 256,
              "seed": 312046,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412046,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312046,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412047,
              "fourth_moment": 3.5099784851107456,
              "independent_fourth_moment": 3.165197425491545,
              "particles": 256,
              "seed": 312047,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0859375,
              "energy": 0.25,
              "equilibrium_seed": 412047,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30078125,
              "energy": 0.75,
              "equilibrium_seed": 412047,
              "independent_cdf": 0.30859375,
              "particles": 256,
              "seed": 312047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.57421875,
              "energy": 1.5,
              "equilibrium_seed": 412047,
              "independent_cdf": 0.58203125,
              "particles": 256,
              "seed": 312047,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8984375,
              "energy": 3.0,
              "equilibrium_seed": 412047,
              "independent_cdf": 0.89453125,
              "particles": 256,
              "seed": 312047,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412048,
              "fourth_moment": 4.2221546588590755,
              "independent_fourth_moment": 3.802217560031133,
              "particles": 256,
              "seed": 312048,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.06640625,
              "energy": 0.25,
              "equilibrium_seed": 412048,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.37890625,
              "energy": 0.75,
              "equilibrium_seed": 412048,
              "independent_cdf": 0.35546875,
              "particles": 256,
              "seed": 312048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412048,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312048,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.859375,
              "energy": 3.0,
              "equilibrium_seed": 412048,
              "independent_cdf": 0.8671875,
              "particles": 256,
              "seed": 312048,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412049,
              "fourth_moment": 3.9650482380813727,
              "independent_fourth_moment": 2.8043119437825705,
              "particles": 256,
              "seed": 312049,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08203125,
              "energy": 0.25,
              "equilibrium_seed": 412049,
              "independent_cdf": 0.09765625,
              "particles": 256,
              "seed": 312049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3671875,
              "energy": 0.75,
              "equilibrium_seed": 412049,
              "independent_cdf": 0.3359375,
              "particles": 256,
              "seed": 312049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.58984375,
              "energy": 1.5,
              "equilibrium_seed": 412049,
              "independent_cdf": 0.6328125,
              "particles": 256,
              "seed": 312049,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412049,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312049,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412050,
              "fourth_moment": 3.163688933416503,
              "independent_fourth_moment": 2.0679700813329864,
              "particles": 256,
              "seed": 312050,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.07421875,
              "energy": 0.25,
              "equilibrium_seed": 412050,
              "independent_cdf": 0.09375,
              "particles": 256,
              "seed": 312050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.33203125,
              "energy": 0.75,
              "equilibrium_seed": 412050,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.62890625,
              "energy": 1.5,
              "equilibrium_seed": 412050,
              "independent_cdf": 0.59375,
              "particles": 256,
              "seed": 312050,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 412050,
              "independent_cdf": 0.87109375,
              "particles": 256,
              "seed": 312050,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412051,
              "fourth_moment": 2.178533583060922,
              "independent_fourth_moment": 2.2815343346146912,
              "particles": 256,
              "seed": 312051,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0546875,
              "energy": 0.25,
              "equilibrium_seed": 412051,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.3203125,
              "energy": 0.75,
              "equilibrium_seed": 412051,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412051,
              "independent_cdf": 0.62109375,
              "particles": 256,
              "seed": 312051,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412051,
              "independent_cdf": 0.89453125,
              "particles": 256,
              "seed": 312051,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412052,
              "fourth_moment": 3.3255400900094285,
              "independent_fourth_moment": 3.433012549442142,
              "particles": 256,
              "seed": 312052,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412052,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.34765625,
              "energy": 0.75,
              "equilibrium_seed": 412052,
              "independent_cdf": 0.34375,
              "particles": 256,
              "seed": 312052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5859375,
              "energy": 1.5,
              "equilibrium_seed": 412052,
              "independent_cdf": 0.61328125,
              "particles": 256,
              "seed": 312052,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412052,
              "independent_cdf": 0.86328125,
              "particles": 256,
              "seed": 312052,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412053,
              "fourth_moment": 3.42228477676641,
              "independent_fourth_moment": 3.313498262386649,
              "particles": 256,
              "seed": 312053,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.06640625,
              "energy": 0.25,
              "equilibrium_seed": 412053,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.31640625,
              "energy": 0.75,
              "equilibrium_seed": 412053,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6328125,
              "energy": 1.5,
              "equilibrium_seed": 412053,
              "independent_cdf": 0.6328125,
              "particles": 256,
              "seed": 312053,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412053,
              "independent_cdf": 0.86328125,
              "particles": 256,
              "seed": 312053,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412054,
              "fourth_moment": 2.894495057630046,
              "independent_fourth_moment": 4.106561287480385,
              "particles": 256,
              "seed": 312054,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0859375,
              "energy": 0.25,
              "equilibrium_seed": 412054,
              "independent_cdf": 0.08984375,
              "particles": 256,
              "seed": 312054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.328125,
              "energy": 0.75,
              "equilibrium_seed": 412054,
              "independent_cdf": 0.30859375,
              "particles": 256,
              "seed": 312054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412054,
              "independent_cdf": 0.609375,
              "particles": 256,
              "seed": 312054,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.89453125,
              "energy": 3.0,
              "equilibrium_seed": 412054,
              "independent_cdf": 0.91015625,
              "particles": 256,
              "seed": 312054,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412055,
              "fourth_moment": 2.6330580821446894,
              "independent_fourth_moment": 3.3753966436834704,
              "particles": 256,
              "seed": 312055,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412055,
              "independent_cdf": 0.10546875,
              "particles": 256,
              "seed": 312055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.27734375,
              "energy": 0.75,
              "equilibrium_seed": 412055,
              "independent_cdf": 0.33203125,
              "particles": 256,
              "seed": 312055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59375,
              "energy": 1.5,
              "equilibrium_seed": 412055,
              "independent_cdf": 0.6015625,
              "particles": 256,
              "seed": 312055,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.9140625,
              "energy": 3.0,
              "equilibrium_seed": 412055,
              "independent_cdf": 0.875,
              "particles": 256,
              "seed": 312055,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412056,
              "fourth_moment": 3.3132685116636984,
              "independent_fourth_moment": 2.928232351977872,
              "particles": 256,
              "seed": 312056,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.06640625,
              "energy": 0.25,
              "equilibrium_seed": 412056,
              "independent_cdf": 0.0625,
              "particles": 256,
              "seed": 312056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.31640625,
              "energy": 0.75,
              "equilibrium_seed": 412056,
              "independent_cdf": 0.3046875,
              "particles": 256,
              "seed": 312056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.6328125,
              "energy": 1.5,
              "equilibrium_seed": 412056,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312056,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.8828125,
              "energy": 3.0,
              "equilibrium_seed": 412056,
              "independent_cdf": 0.90234375,
              "particles": 256,
              "seed": 312056,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412057,
              "fourth_moment": 2.567499659666664,
              "independent_fourth_moment": 2.4802308162314626,
              "particles": 256,
              "seed": 312057,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.0703125,
              "energy": 0.25,
              "equilibrium_seed": 412057,
              "independent_cdf": 0.078125,
              "particles": 256,
              "seed": 312057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.24609375,
              "energy": 0.75,
              "equilibrium_seed": 412057,
              "independent_cdf": 0.2890625,
              "particles": 256,
              "seed": 312057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.58984375,
              "energy": 1.5,
              "equilibrium_seed": 412057,
              "independent_cdf": 0.578125,
              "particles": 256,
              "seed": 312057,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90234375,
              "energy": 3.0,
              "equilibrium_seed": 412057,
              "independent_cdf": 0.89453125,
              "particles": 256,
              "seed": 312057,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412058,
              "fourth_moment": 2.67127167470887,
              "independent_fourth_moment": 3.0342279011047637,
              "particles": 256,
              "seed": 312058,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.1015625,
              "energy": 0.25,
              "equilibrium_seed": 412058,
              "independent_cdf": 0.07421875,
              "particles": 256,
              "seed": 312058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.31640625,
              "energy": 0.75,
              "equilibrium_seed": 412058,
              "independent_cdf": 0.32421875,
              "particles": 256,
              "seed": 312058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412058,
              "independent_cdf": 0.59375,
              "particles": 256,
              "seed": 312058,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.875,
              "energy": 3.0,
              "equilibrium_seed": 412058,
              "independent_cdf": 0.890625,
              "particles": 256,
              "seed": 312058,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412059,
              "fourth_moment": 2.579610064203603,
              "independent_fourth_moment": 2.255338247867213,
              "particles": 256,
              "seed": 312059,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.08984375,
              "energy": 0.25,
              "equilibrium_seed": 412059,
              "independent_cdf": 0.0703125,
              "particles": 256,
              "seed": 312059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.32421875,
              "energy": 0.75,
              "equilibrium_seed": 412059,
              "independent_cdf": 0.3125,
              "particles": 256,
              "seed": 312059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.61328125,
              "energy": 1.5,
              "equilibrium_seed": 412059,
              "independent_cdf": 0.60546875,
              "particles": 256,
              "seed": 312059,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.890625,
              "energy": 3.0,
              "equilibrium_seed": 412059,
              "independent_cdf": 0.8984375,
              "particles": 256,
              "seed": 312059,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412060,
              "fourth_moment": 2.5273793252622654,
              "independent_fourth_moment": 3.367176892015067,
              "particles": 256,
              "seed": 312060,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.11328125,
              "energy": 0.25,
              "equilibrium_seed": 412060,
              "independent_cdf": 0.0859375,
              "particles": 256,
              "seed": 312060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30859375,
              "energy": 0.75,
              "equilibrium_seed": 412060,
              "independent_cdf": 0.28125,
              "particles": 256,
              "seed": 312060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.5703125,
              "energy": 1.5,
              "equilibrium_seed": 412060,
              "independent_cdf": 0.58984375,
              "particles": 256,
              "seed": 312060,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90234375,
              "energy": 3.0,
              "equilibrium_seed": 412060,
              "independent_cdf": 0.90625,
              "particles": 256,
              "seed": 312060,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412061,
              "fourth_moment": 2.4381146479374904,
              "independent_fourth_moment": 3.933399964486223,
              "particles": 256,
              "seed": 312061,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.05859375,
              "energy": 0.25,
              "equilibrium_seed": 412061,
              "independent_cdf": 0.08203125,
              "particles": 256,
              "seed": 312061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.2890625,
              "energy": 0.75,
              "equilibrium_seed": 412061,
              "independent_cdf": 0.32421875,
              "particles": 256,
              "seed": 312061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.625,
              "energy": 1.5,
              "equilibrium_seed": 412061,
              "independent_cdf": 0.61328125,
              "particles": 256,
              "seed": 312061,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.88671875,
              "energy": 3.0,
              "equilibrium_seed": 412061,
              "independent_cdf": 0.87890625,
              "particles": 256,
              "seed": 312061,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412062,
              "fourth_moment": 3.1084477838170503,
              "independent_fourth_moment": 2.529285119255736,
              "particles": 256,
              "seed": 312062,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412062,
              "independent_cdf": 0.078125,
              "particles": 256,
              "seed": 312062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.33203125,
              "energy": 0.75,
              "equilibrium_seed": 412062,
              "independent_cdf": 0.28125,
              "particles": 256,
              "seed": 312062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.59765625,
              "energy": 1.5,
              "equilibrium_seed": 412062,
              "independent_cdf": 0.578125,
              "particles": 256,
              "seed": 312062,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.87890625,
              "energy": 3.0,
              "equilibrium_seed": 412062,
              "independent_cdf": 0.91015625,
              "particles": 256,
              "seed": 312062,
              "series": "cdf-seed"
            },
            {
              "equilibrium_seed": 412063,
              "fourth_moment": 3.629038205866304,
              "independent_fourth_moment": 3.1616589682486156,
              "particles": 256,
              "seed": 312063,
              "series": "dsmc-seed"
            },
            {
              "cdf": 0.078125,
              "energy": 0.25,
              "equilibrium_seed": 412063,
              "independent_cdf": 0.1015625,
              "particles": 256,
              "seed": 312063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.30859375,
              "energy": 0.75,
              "equilibrium_seed": 412063,
              "independent_cdf": 0.328125,
              "particles": 256,
              "seed": 312063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.56640625,
              "energy": 1.5,
              "equilibrium_seed": 412063,
              "independent_cdf": 0.609375,
              "particles": 256,
              "seed": 312063,
              "series": "cdf-seed"
            },
            {
              "cdf": 0.90234375,
              "energy": 3.0,
              "equilibrium_seed": 412063,
              "independent_cdf": 0.88671875,
              "particles": 256,
              "seed": 312063,
              "series": "cdf-seed"
            },
            {
              "energy": 0.25,
              "exact_finite_n": 0.08078548073184319,
              "independent_mean": 0.07965087890625,
              "independent_standard_error": 0.0019132231814388632,
              "maxwell_limit": 0.08110858834532418,
              "mean": 0.0826416015625,
              "particles": 256,
              "replicate_rmse": 0.017033162499854017,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.0021331973178680135
            },
            {
              "energy": 0.75,
              "exact_finite_n": 0.316936656896718,
              "independent_mean": 0.31536865234375,
              "independent_standard_error": 0.0026506074979376053,
              "maxwell_limit": 0.31772966966378746,
              "mean": 0.31536865234375,
              "particles": 256,
              "replicate_rmse": 0.023502497009585684,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.0029544390260840547
            },
            {
              "energy": 1.5,
              "exact_finite_n": 0.6077689403361478,
              "independent_mean": 0.6064453125,
              "independent_standard_error": 0.002139894971139051,
              "maxwell_limit": 0.6083748237289109,
              "mean": 0.60284423828125,
              "particles": 256,
              "replicate_rmse": 0.018098265109639418,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.0021941282017834637
            },
            {
              "energy": 3.0,
              "exact_finite_n": 0.8885824386328125,
              "independent_mean": 0.88946533203125,
              "independent_standard_error": 0.0015676255399654736,
              "maxwell_limit": 0.8883897749052875,
              "mean": 0.88909912109375,
              "particles": 256,
              "replicate_rmse": 0.01384821140575461,
              "seeds": 64,
              "series": "cdf",
              "standard_error": 0.0017434958422528235
            },
            {
              "exact_finite_n": 2.9921773142112125,
              "independent_mean": 2.9900268199294744,
              "independent_standard_error": 0.06714738470995617,
              "maxwell_limit": 3.0,
              "mean": 2.949642092262706,
              "particles": 256,
              "seeds": 64,
              "series": "fourth-moment",
              "standard_error": 0.06393083073356
            },
            {
              "expected": 3.0,
              "mean": 2.9999999999999996,
              "particles": 256,
              "round": 0,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.0
            },
            {
              "expected": 1.4941176470588236,
              "mean": 1.4688993261180765,
              "particles": 256,
              "round": 1,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.020500504191095587
            },
            {
              "expected": 0.7441291810841985,
              "mean": 0.7220990889726394,
              "particles": 256,
              "round": 2,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.01814365219216598
            },
            {
              "expected": 0.3706055137164439,
              "mean": 0.36092632472571073,
              "particles": 256,
              "round": 3,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.01547902161296517
            },
            {
              "expected": 0.18457607938034656,
              "mean": 0.17419040914261072,
              "particles": 256,
              "round": 4,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.016140210970813078
            },
            {
              "expected": 0.09192612580903535,
              "mean": 0.09056200632274114,
              "particles": 256,
              "round": 5,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.014558372488053455
            },
            {
              "expected": 0.04578281559900977,
              "mean": 0.029728752890648996,
              "particles": 256,
              "round": 6,
              "seeds": 64,
              "series": "anisotropy",
              "standard_error": 0.01277414631187595
            }
          ]
        },
        "method_ids": [
          "dsmc"
        ],
        "navigation_source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-execution-discovery.json": "59d15442970b7141e411d7d9095476afcb49f7407489f8d1fc727cd965f37f2f",
          "catalog/atlas-methods.json": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
          "catalog/atlas-problem-links.json": "aa740ae9edb3fa0f5038cfb8be9acc0c7c1b57f8b8f0b5ff11592b993ed02d7c",
          "catalog/atlas-reference-metadata.json": "67e404b2c1aef9aa5f1cccb16a3ce5c7a35335fc7a5195a63c03e77e2bf3064c",
          "catalog/atlas-reference-supplements.json": "4cf39043693c70e4134cea6de19b89b5c371c910ea5d85a90dcd3e1b2fbb4fef",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "catalog/atlas-test-problems.json": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-nonlinear.png": "9b11bf9725aa4256a36bbfd29ba37c346ea7757456d09aec20505727a1286ff5",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-pattern.png": "5b4e51780084bfed99e5c8ff2d3a35900014c52745f62577f09cba1ef59a1f59",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png": "5f49ba07a6c8041814cb9232a60c60cabd0c606f4045916cad93caf7667716b8",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png": "bd2eb0349f22e5aeea427cc95010c0f7db2dc806553d8724bdf1883b512f2745",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png": "ebc0a58aaaa831fdce8faa446b1ae8b42823fd5d817a7dd9330058ccf2fd65df",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png": "5da9a7a93338c2c9e9349bf22425df1e87a271f5f984a071c6cd1e618613e0f3",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
          "code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
          "code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/results/sa-amg.png": "5c45adc8d863129f320884c1ed61a5c1eb5413cfde3c07a8859e99baef58705e",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png": "92a97dcbf430c557cd8622762c1e8bb291bd98224e37d629f2665ce71f1e0a67",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png": "a16bf22ab58330a8a6612a9da16780d4e53999f4fa2606350dbad19b65c33824",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png": "d8b498925ef3fd099b3ec8e5b51fc35ec6033d94a5cc21e2d664e99bdd42dfe2",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/brio-independent.png": "e0c1f27e6b01d82084e20bc37398423411849374aa103133ca4df8db8e9b5c62",
          "code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png": "498cd2842f093fe173c7cc19764d36cac1e12ce019f5b7f0eb9bfa74bbb191c1",
          "code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png": "d1e2a41d58baa80ea3910c7bab4d7efa0e6fcaa46a694eb102e2cc172d60795f",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/results/shu-independent.png": "0e5cc09c13e29f99160d4a22b489f98c9f24f4416515f01d1531d8112680a4e1",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
          "code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
          "code/validated-examples/2026-11-22/models/results/langevin-harmonic.png": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
          "code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png": "4e384a77f7d4288841ef1b99fabe92b1021805bcd8958d8f0ca8da9b869b4303",
          "code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png": "377a985727d54477ba021b571b137562f65979026dc848808d4ad50b81b84492",
          "code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png": "9358e2e4e7c7d8cb9f5e0bcb4d6cb7c2cf52f0beb7cc14fe64313261aec5363d",
          "code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png": "3263e20e5502a7ba8cf358ab8f9034acda4ec192a1916bae8316f08217b7e412",
          "code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png": "894bbfc64f1a76efb5ed9f5dc370d916cb8e5dc2d758fddd12f8aed34657f20f",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png": "4207da16dbd3e326736684e40899ced22cd23c00071f5623a1e61d838db52d9e",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/dsmc.png": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
          "code/validated-examples/2026-11-22/particles/results/ewald.png": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
          "code/validated-examples/2026-11-22/particles/results/fmm.png": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
          "code/validated-examples/2026-11-22/particles/results/pic.png": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
          "code/validated-examples/2026-11-22/particles/results/radiation-transport.png": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/results/spme.png": "4d8b32bf087ffffd40b23a37c8b93d914eae4155b07be837da752bea4a4f0fea",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/reaction-diffusion-splitting.png": "ac165c53c4832328365e2a2c4bc507a6ab73e053ac712d5f402f2b22137bee1d",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png": "c4ea7f308b8cd14669bbe11b9d62edf964f2c21db828bcdf2a5aae2ffdc62a43",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png": "f49ebc2c68942b7a946e9954b6cd0bc09e412a377ded606a59615c2ef447a7c4",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity.png": "f1d024c853686c5733c1139f5836392352cfa2cf1390f1f2a69e3215872b0877",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth.png": "a3684897868cbe355eac802f7d232dca8b5cc69b8ac55fd7a1ef90faad37fb73",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth.png": "349f1c7cb35695180088bb3b66c4b0c8a26407ee0a4c9bccf4de48b37f160bbf",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d.png": "cca6fdfc8f524ee05f729437b38ce064f276aaebe1485ed6e26045c279ac1ae4",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast.png": "40a5d1f86e9aecab42be47d61c7c3b1b2e6e04a0cad8938caaa6d7c3ab5f2146",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png": "264ec174a0aaeb374d6506ba91503f44e6518ebb9f91a7a309ff8a890f372906",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png": "8e85ee6e755ba71c723b19b5222e85e450f88c4383bbce7526b23a6d6f04cdb8",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png": "af3c5bc89657b250436a73571bfb793345c17dc283c08d8f9b278060138918f9",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/noh-shock.png": "11d0f030985cf900b04ce6f8b903be486684c43129f2e3f4226ed81b70041f4f",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png": "d64eec93ced27bb3f052e58368a528812aa073d093008d7424cedb8491e34bb0",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png": "4ed33ed27a1e4f31f1c7dd980ca117f62b8327acb8c227e848b5f8b08755724a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection.png": "564ab5c372e1c4ce5e468876142858830f6425eca79a7dc34a18568ecc89edff",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png": "d122d7866e7a6d2b6d61e11c1d6401d2d9cea4a16a183d65b1e98d3fcf36bcd9",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png": "1c8a01a81e2bb848e188aae3d6bb27183ea779f03ca53cd8a355a01dc72aa980",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r.png": "0ee54214dba1b696efca45dcbf0749c4ddc7c1c031d473632cb8083c2e9f0eaa",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/forward-step-m3.png": "8f4ad22c5af00347914f9dfee7a84f9a07fdf9da5394674937013fad5f94bf16",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png": "9f19e5bd2d2cc822fb0933f883f39255d3cbd4b7c60de2e57e65c51e1f25b026",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png": "0c66cdfc63ca13037d6c9f1938c3acd7be577a824c13229d46b88fe020b89821",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png": "54c6d02fd40c0bf702f413f8ce12aaefc43a5f911d681b42ad7634d6a26ebdde",
          "code/validated-examples/2026-11-23/level-set/results/level-set-translation.png": "4e99dec1449e65944b246b2280dd5439a5dbc59a99633b201f57e5cd0453507e",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex.png": "38635f161af26efd48e0c0a2bc463974e3e81e6b506770a4c6f6c19b24be1970",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png": "97721e553477917db10427c66a808671bab2ceeff3453f611bd9c01fdd1745bb",
          "code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png": "4ba5c9954fea288c712fcf996e80b0d1a71ed89b627389487540bfedeaeee89a",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png": "ab54df460dfcd7f3d4490154ed981f95e6c534405a8fbeaf79bc7030875c7412",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png": "74ff75f2f29fa9ebb1fdac5f682d9ec25abb45d1599edb0ae7e917d0f2b3b63b",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png": "890de149235b3b4eb59127eb2fa19821f8edf2aada5ee42c35ca901db4719d8d",
          "code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png": "6cbefd032d2e6324686e5ad43cb9d12687a6b65fe45f0f1b729c879e80ed9f6c",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png": "de8677583f27524c02fa336f64f31346092274ef880931f5b84f96f0ec2862f6",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png": "7d8f6efe75187a64c54f399009f1b26ef8c6ffb9305ff5a33fd1573b9426f7e2",
          "code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png": "30955aa6ac1cf89f451811a1050fb3f696fec928512e77b355fd2af340fe9f8a",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection.png": "d4afeebdf38e32dcaf3a2c58288ef4ed2f1f79c7c32e89c80f40d71199a11c37",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png": "fdad68cc85073ba5d51bc9b48b34c116896d2c99cf497bdda32faa2d27481ef7",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png": "462d58375af1a86ce16672c5ac827012a17f13902f40b622736382b1ace5fd6a",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png": "3b91bc40a354bebf41dfae5658f077c4a2eb8ffcbfd537a6211c9c96a52dce2c",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png": "3eba6d26a3bf4cdde1ed6586f9a740199e73afbaf708e5d706fa3e48aa1e5f2e",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-landau-damping.png": "a6f87bd3c015fffe2ae1c1496e5648aa67bc3fb81d14c0dac3c41f19f84acc01",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-two-stream.png": "e732225e4276913e1764258dda3fa43b7be3e0fc7dbe47bace295c5a007f1736",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon.png": "b2fae938bbb2e2f8b179f079baf86c85ec6ead23cc99ecbf019e4a2c80ec6167",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation.png": "1d7ed7b6669b25cbe45951d26ffc82974790c5234237eff32e7456064822ed27",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation.png": "bbe9b09cfbefe52de3bd35c667fb86452e425d3fc1baf539329fb8198d344295",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk.png": "c7818b4919abe37736a8bb683df9624c2ab5f4eacfce91a77503461acec35998",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png": "b98bc1a387377a1428efcc57e5e5b987788598f99d9368b924c862118b71121e",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png": "55fef04a1f81b1527ecd40df74c6093dc48aa744bb7dadf286c217d69b414218",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png": "dd090402eec36d647d7fc8b598bd79502853a28e7ca0fbdaed13fe707c91f489",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png": "6c0034b85c730a1ebc76032ddbc7b5369b2e0cc1dc8eaa80cdb0ac9a8b73898a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png": "0928ef92d1b9c4ec2b502f7f56193f52849bb3e656076ad78dae15b34cdf1670",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png": "08b59e9171944215a9a4329f4f2836ddb9bc16008f81bf4264df0ac4923bb14b",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png": "9b15a3f5b80d23ad8b618411116389eb2057f7ad24a927abb6327e1a444b0f10",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png": "964157f16d93c4ac4c67a3301874b08ca2a7ee4f351a59746f5402a57c7bf0bb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png": "2a240064c614ffa562b0e0c48a0cfa3f19a748d9286bed484eccc95e03a1fb75",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png": "e11b96d613e8926ff6634cec704cc939a47f027573456eceb6db29c5735aac5b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png": "8665d2dfac7df143f2866b6631b13473a4a31006ab9a2f1fbae92d47072b147d",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png": "8f8a5b33041f5c106a34725d399120fe4e26887129fca43c3d147867f474d84b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png": "284a97ea6a236090515681f1691d867300e9a10da2bd0388f647ff6ad4239b46",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png": "0ac69bd544a89a7f831f8b4f1a5a5beccd853d70523b5d99c96aab49f70acef3",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
          "code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png": "acea428c2a5451bf7f9af8238c0fe3a41efa89178960bd8b97efee04f72d1f20",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png": "2c9ab9c83084ab5d2edae4672b52a53a8a36c027b4977e33815b8ce335e7825d",
          "code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png": "85ceac38e47526e37f66ad9295168ab2d4a5e518c9bbbfea90d0456c5cc38495",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png": "79352aac7310de162443e3692f9fc32898ce8c3f73bb0d6088ae40aead2e1236",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock.png": "7e0e1af4543efca816a5b900b2f4c9d4fc3fccacbf1eb3e367e6e4775c2cd92c",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png": "43b8dbc48c05c258930ab6466734c3460613fe1372eb66d6c7c826c077b64b21",
          "code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png": "d43c92c73eeae7dbbd83d9d13abdef46d1ed9a408ce3fb5bf958ef7be9172e2a",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png": "1f59c992e01e6258c987ec518a675379cb426e43e1f8b2ad4f60085bcbba9794",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png": "47b63b55ad7ff1fe1fc698e63b13c7b464a915a2f51a353f9ad3abfa63438feb",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png": "59f4889b7cf7902b90266e488c6fddb2efcc9b7e84826120d9989d2b403f69c6",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png": "04478d0ed7086362be1708314eb1d8bf5648f7017bb9efcb729bdec42f67fbe1",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png": "507419bc07f14a0101bc449dddfcd1b89de53895ced77d238b4532681872fede",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control.png": "c86a5efb70642d1e1ddc4333aef5900cd6fdf74610f9d4456ba4e49008afcc77",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png": "76ebf22ef9d76d6d302a4976a01d0a02d866314f10c37b9aa4af61a214a2abf1",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20.png": "b43d756e18fa6d84f5219fc00386da735086c577fe7baab622df97d46530ff3e",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png": "6dfa4f79ffabe83e6292ffab222102f557e5b2e6a8a6ea56ce36d308d6e38871",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png": "912e84a14005ad39654a6af4f60d6ad1332cea79aac1d3db62acdf42a2d9a77e",
          "code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png": "0dbe625cefb48f305a884209bc7c1a1083d7473ff25ce29dd51990409505d2fb",
          "code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png": "8bd8a6fc206ce3031c036a00cb9a1af12277e2fa0c934aa2c478de2429c33412",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d.png": "27bcf9ed63f5773c8719b6cd70441069b90a0066f30d1a7be6f79b92a53329ca",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d.png": "31ed880840e9fb99de2f85001a1584449d0f2afd77402d48c06dbe948bffba6f",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png": "3cec1688a221f639f9323e5db61e258798ce6c5761d8e1897ba19d4b8dd13077",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png": "b8a41fc333194a9cc5b39df62c894f9ffaaef5827b9375a1ee88e7839d3d6c61",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png": "7fe40a7026b4a60350785f57d21a937604a2a163a5e10da0a23a641de5f173f5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png": "e75030219736de92e19b2f2ded569a0d19de5fbf3916c1db2ce3d55e9ea0f433",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png": "29bbdcd63dc7154cb330aca395650a32045cb43159dd07b05b47ddc53774f1c7",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png": "c685eb0739e84174bb27422cd121b765cd3b9c7997b9a6d7a244bfb2bd3061f1",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png": "42bb47be2ff7b39fe649775364a1319e035c89c81fc9d9d08701e442ffbf09ea",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png": "bc9f1e1e4b9a8eec3a6a6acb8891876ea642627046bd2395f07d63453762569a",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png": "a2ce774443577b3da74150837a0c44d6bbb6e5898a996c840d4fdff9f52419a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png": "4e91eb3f42e994cdf26844cbd3fd7188f3397fe0d889a8477786a49440b5fac8",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png": "8515541cb6ae0fb774e093238e0b21983b29749053db2776e45f17dbc7108f51",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png": "8cf8b9c5946bbec3a3c4cef110ff3bed1c5ddc9edf77c94b6a454129e2c536fb",
          "code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png": "c0ebf146b8708eccd7174ee553417c6224f36c03a97ed6e8a09efe7a894e6a52",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
          "code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png": "54eff6035d84c6fa0bed04722537c85d31653911b6b1196391ea6d538f00cb7e",
          "code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png": "9b45e3cc69ef7af27848683d0e7955c215c90da800cd6313d092f0afba36bd5f",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png": "3f503ee0571df93719f30817552dc5f8152a5042975319acd9a450599f2ecbdc",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png": "c3174a47c54a214446573187e936170f1bb4f1500e2d6beeb8e1e0332718d577",
          "code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png": "39903417b2c3c3c1e763fa687cb35c08f53f781951ec34e29ad25ecb32baee77",
          "code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png": "15482a6b83ba4d281aa350cc39ad621273694fe0126489b1992f606caa1e51c6",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
          "code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
          "code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png": "ea28a5f74ffda13ea9bc3261d83e8085994e36345dfab622690ac706ca2c3312",
          "code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
          "code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png": "bd65a9cb67aa5e92d5c81903ad94d2e6afae9eb3c9df85b7930c3e1b9231dad3",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/results/seir-linearization.png": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png": "aecc1b9245f2bf9003cf77c627149b9255606cb728c08b5f00fef00a8fedff2a",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vef-fourier-scattering1d.png": "bf8f354b57aad3bdd6ef72d861b12f04b5369c173b26995502a32d96a7e0d103",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vet-fourier-source2d.png": "eb3792a2826a804fc272a86872f6ea33a45e455a4eff95ba0161bc526ac5a81a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png": "a241f52ad25a0448e579a4a93409cb3b985b51bd66786e7f3803dd6b31ae0074",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png": "0556a8dc0d7e640f72a09084e59006581c97b2b25cf8e34eb722d8c54967c67b",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png": "9e9fc0015e4620abdb5f61ab0cd0ba30dd0883e78742b3b95dcacb77f5a7b37a",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png": "ba2f7b0ecc5739b3461700026043806349712d6a354962b3933158a2988c9525",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png": "4cae679d964da945d9df03a57c269b8318ada9df361d0c9a502ce53486e202c8",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "numerical-methods-atlas/assets/reference-solutions.json": "c33118198faa7b35b4f66d7aad6353206f6d90c848f12e0a059874b91f897edc",
          "numerical-methods-atlas/code-and-data/examples.json": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
          "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b",
          "numerical-methods-atlas/gallery/preview-manifest.json": "16c2cfdb46833d74cc2ede80e6f73ba5a54206616d12ddfe2ab1261a8ab3b6ba",
          "numerical-methods-atlas/locales/messages.json": "5afdb797b5d4cd4464220baa7112e0c0a68fbb1e344c35182c58bd9111b91253",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "problem_id": "maxwell-collisions",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-particle-transport/#dsmc-statistics",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particle-transport/#dsmc-statistics"
        },
        "reference_implementations": [
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.special.betainc.html"
        ],
        "references": [
          {
            "author": "G. A. Bird",
            "doi": "10.1063/1.1710976",
            "id": "bird1963",
            "review_level": "metadata-only",
            "review_note": {
              "en": "Official Sandia DSMC commemorative document and DOI metadata checked; publisher text unavailable and the original hard-sphere model is not claimed as reproduced.",
              "ja": "Sandiaの公式DSMC記念文書とDOI書誌を確認。出版社本文は取得できず、原著の剛体球モデルを再現したとは主張しません。"
            },
            "title": "Approach to Translational Equilibrium in a Rigid Sphere Gas",
            "url": "https://doi.org/10.1063/1.1710976",
            "year": 1963
          },
          {
            "author": "E. Scalas, A. T. Gabriel, E. Martin and G. Germano",
            "doi": "10.1103/PhysRevE.92.022140",
            "id": "scalas2015",
            "journal": "Physical Review E 92, 022140",
            "review_level": "primary-abstract-and-selected-theory; separate center-of-mass sphere derivation",
            "review_note": {
              "en": "Initial design reviewed the abstract; subsequent additional review consulted selected finite-system theory. Explicitly derive the zero-momentum sphere marginal here; no original molecular-dynamics data are reused.",
              "ja": "初期設計は原著抄録を確認し、その後の追加レビューで有限系分布の理論の一部を参照。ここでの運動量0の球面・周辺Beta則は明示的に導出し、原著の分子動力学データを再利用したとはしません。"
            },
            "title": "Velocity and energy distributions in microcanonical ensembles of hard spheres",
            "type": "article",
            "url": "https://arxiv.org/abs/1207.3505",
            "year": 2015
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-particle-transport-2026-11-22",
            "bytes": 1135472,
            "file": "atlas-particle-transport-2026-11-22.zip",
            "sha256": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/kinetic_experiments.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/kinetics.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/longrange_experiments.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/electrostatics.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/fmm.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/source-manifest.json",
          "passed_tests": 75,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/test_kinetics.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/test_longrange.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/test_runner.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/verification.json"
        },
        "scope": {
          "en": "These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems.",
          "ja": "共通22実行例の台帳とは別に管理する追加検証集です。配布ZIPを独立展開し、各グループの全固定入力と検査を実行した記録を示します。設定・手法・刻み幅の違いを独立した物理問題の数には加算しません。"
        },
        "source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/ale_piston.py": "a0afb8cfc9372a8865ec1d73fef62cb5516eedc5bb5396f4f281ff5f671d2cae",
          "code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py": "aa9d35837e97a772a46e9aa358f56f1ca9bc7b69e98e34d8626fc3e742bbf5e2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
          "code/validated-examples/2026-11-25/continuum-particle-controls/sphere.py": "b352773dd6418e04e3f44892cb3e89873f9d650153a0da0f7a04ada90d39b56b",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "summary": {
          "en": "Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.",
          "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
        },
        "title": {
          "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
          "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/",
        "validation": {
          "en": "Check maximum momentum/energy errors over all rounds against deterministic tolerances. Use independent-seed standard errors for six-round anisotropy, four energy-CDF points and fourth moments against the finite-N beta reference. Separate decreasing CDF sampling error with N from finite-N Maxwell bias.",
          "ja": "全roundの運動量・エネルギーの最大保存誤差は決定論的な許容値で検査します。最初の6roundの異方性、4点のエネルギーCDF、4次モーメントと有限NのBeta参照との差は、独立seed間の標準誤差で測ります。NによるCDF標準誤差の減少と、有限NからMaxwellへの偏りを分けます。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000092",
      "NMA-S-000061",
      "nma-method-dsmc"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/37",
        "record_sha256": "3d981606fbffcbe5a5752bb05b3a876212d077004ce25a585d5008de94d509f0",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-particle-transport/#dsmc-statistics",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particle-transport/#dsmc-statistics"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Homogeneous equal-mass isotropic Maxwell collisions; N=16/64/256, 64 independent seeds, zero momentum and sum|v|²=3N. Start with two beams and run 24 collision rounds; rounds are not calibrated physical time.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000042"
    },
    "coverage": "Resource metadata for case dsmc-statistics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000042.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000042-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Homogeneous equal-mass isotropic Maxwell collisions; N=16/64/256, 64 independent seeds, zero momentum and sum|v|²=3N. Start with two beams and run 24 collision rounds; rounds are not calibrated physical time.",
        "keywords": [
          "case",
          "dsmc-statistics",
          "DSMC衝突成分：有限N平衡・保存則・統計誤差",
          "DSMC collision component: finite-N equilibrium, invariants and statistical error",
          "dsmc",
          "NMA-C-000042"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "NMA-C-000042",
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
    "dsmc-statistics",
    "DSMC衝突成分：有限N平衡・保存則・統計誤差",
    "DSMC collision component: finite-N equilibrium, invariants and statistical error",
    "dsmc",
    "NMA-C-000042"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000042",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000092",
      "target_label": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
      "type": "references"
    },
    {
      "target": "NMA-S-000061",
      "target_label": "Particles and transport: independent references, conservation and statistical error",
      "type": "references"
    },
    {
      "target": "nma-method-dsmc",
      "target_label": "DSMC and kinetic transport",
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

# DSMC collision component: finite-N equilibrium, invariants and statistical error

Metadata record describing an atlas case resource. Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Homogeneous equal-mass isotropic Maxwell collisions; N=16/64/256, 64 independent seeds, zero momentum and sum|v|²=3N. Start with two beams and run 24 collision rounds; rounds are not calibrated physical time.

## Identity and scope

- Card ID: NMA-C-000042
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/37
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

DSMC衝突成分：有限N平衡・保存則・統計誤差

有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000092 — Conservation and Maxwell relaxation in a homogeneous DSMC collision component
- NMA-S-000061 — Particles and transport: independent references, conservation and statistical error
- nma-method-dsmc — DSMC and kinetic transport
