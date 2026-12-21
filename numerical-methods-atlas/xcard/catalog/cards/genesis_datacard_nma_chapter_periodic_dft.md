---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference\". Linked methods: Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW; Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Local Kohn–Sham DFT; This execution’s formulation and conditions; Local Kohn–Sham DFT. Scope of linked resources: Representative local Kohn–Sham equations. Published examples cover spin-unpolarized exchange-only Dirac LDA for spherical helium and LDA exchange plus VWN5 correlation for fixed periodic He/He₂ cells. The radial atomic implementation and periodic PySCF workflows are separate series with different bases, boundaries and references. Inspect each input and validation record below; these examples do not validate GGA, hybrids, general materials or excited states. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and comparison conditions; Immutable periodic-helium energy and force reference audit; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and checks; Immutable periodic-helium energy and force reference audit. Scope of linked resources: Use stored independent DFTK, SCF, basis and k-point checks for a fixed small periodic He cell, limited to the pseudopotential and exchange-only LDA model. Linked code: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic electronic structure and k-point sampling — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — code and validation status. Scope of linked resources: Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "periodic-dft",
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
      "en": "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
      "ja": "周期DFT：Γ点・k点積分・基底・SCFと独立参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter periodic-dft. See the original record for evidence and limitations."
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
        "id": "periodic-dft",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "periodic-he-dft",
                "method_ids": [
                  "kohn-sham-dft",
                  "electronic-bases",
                  "scf",
                  "xc-functionals",
                  "pseudopotentials",
                  "k-point"
                ],
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
                },
                "note": {
                  "en": "Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated.",
                  "ja": "固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "periodic-he-forces",
                "method_ids": [
                  "kohn-sham-dft",
                  "electronic-bases",
                  "scf",
                  "xc-functionals",
                  "pseudopotentials",
                  "k-point"
                ],
                "name": {
                  "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
                  "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
                },
                "note": {
                  "en": "Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.",
                  "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-forces/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-forces/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-k-point",
                "method_ids": [
                  "k-point"
                ],
                "name": {
                  "en": "Periodic electronic structure and k-point sampling — code and checks",
                  "ja": "周期電子状態とk点：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/k-point/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/k-point/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-periodic-he-dft",
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — code and validation status",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "periodic-he-dft",
                "id": "kohn-sham-model",
                "name": {
                  "en": "Local Kohn–Sham DFT",
                  "ja": "局所Kohn–Sham DFT"
                },
                "note": {
                  "en": "Representative local Kohn–Sham equations. Published examples cover spin-unpolarized exchange-only Dirac LDA for spherical helium and LDA exchange plus VWN5 correlation for fixed periodic He/He₂ cells. The radial atomic implementation and periodic PySCF workflows are separate series with different bases, boundaries and references. Inspect each input and validation record below; these examples do not validate GGA, hybrids, general materials or excited states. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "密度汎関数の局所KS代表形です。公開例は、球対称Heのスピン非偏極・Dirac交換のみLDAと、固定した周期He／He₂セルのLDA交換＋VWN5相関です。原子の動径実装と周期PySCFワークフローは別系列で、基底・境界条件・参照も異なります。各例の範囲は下の固定入力・検証記録で確認してください。GGA・hybrid・一般物質・励起状態まで検証した意味ではありません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#kohn-sham-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#kohn-sham-model-ja"
                }
              },
              {
                "id": "formulation-periodic-he-dft",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "KS-LDA for a fixed 3D periodic He cell. BZ integration meshes differ from band paths; numerical convergence differs from physical-model accuracy.",
                  "ja": "3次元周期・固定HeセルのKS-LDA。BZ積分メッシュとバンド経路、数値収束と物理近似を区別。"
                },
                "role": "approximation",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-periodic-he-dft-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-periodic-he-dft-ja"
                }
              },
              {
                "id": "kohn-sham-model",
                "name": {
                  "en": "Local Kohn–Sham DFT",
                  "ja": "局所Kohn–Sham DFT"
                },
                "note": {
                  "en": "Representative local Kohn–Sham equations. Published examples cover spin-unpolarized exchange-only Dirac LDA for spherical helium and LDA exchange plus VWN5 correlation for fixed periodic He/He₂ cells. The radial atomic implementation and periodic PySCF workflows are separate series with different bases, boundaries and references. Inspect each input and validation record below; these examples do not validate GGA, hybrids, general materials or excited states.",
                  "ja": "密度汎関数の局所KS代表形です。公開例は、球対称Heのスピン非偏極・Dirac交換のみLDAと、固定した周期He／He₂セルのLDA交換＋VWN5相関です。原子の動径実装と周期PySCFワークフローは別系列で、基底・境界条件・参照も異なります。各例の範囲は下の固定入力・検証記録で確認してください。GGA・hybrid・一般物質・励起状態まで検証した意味ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#kohn-sham-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#kohn-sham-model-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "periodic-he-dft",
                "image": {
                  "caption": {
                    "en": "Periodic LDA for fixed He: separate Gamma/k sampling, Gaussian orbital basis, FFT grid and SCF. Includes independently converged DFTK plane-wave reference differences.",
                    "ja": "固定Heセルの周期LDA：Γ点とkメッシュ、Gaussian軌道基底・FFT格子・SCFを分離。DFTK平面波参照の打切り収束と差も表示。"
                  },
                  "height": 1125,
                  "sha256": "cfc54c4f1adb395de91152204cadbf44f6653864032d1fe7307fb6c44ecc3168",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/results/preview.png",
                  "width": 1950
                },
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "k-point",
                "name": {
                  "en": "Periodic electronic structure and k-point sampling",
                  "ja": "周期電子状態とk点"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/k-point/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/k-point/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "kohn-sham-dft",
                "name": {
                  "en": "Kohn–Sham density functional theory / DFT",
                  "ja": "Kohn–Sham密度汎関数法"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kohn-sham-dft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kohn-sham-dft/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "electronic-bases",
                "name": {
                  "en": "Electronic-structure basis sets",
                  "ja": "電子状態計算の基底"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "scf",
                "name": {
                  "en": "Self-consistent field iteration / SCF",
                  "ja": "自己無撞着場反復（SCF）"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "xc-functionals",
                "name": {
                  "en": "LDA, GGA and hybrid functionals",
                  "ja": "LDA・GGA・hybrid汎関数"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "pseudopotentials",
                "name": {
                  "en": "Pseudopotentials and PAW",
                  "ja": "擬ポテンシャル・PAW"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "k-point",
                "name": {
                  "en": "Periodic electronic structure and k-point sampling",
                  "ja": "周期電子状態とk点"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/k-point/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/k-point/?lang=ja"
                }
              },
              {
                "id": "kohn-sham-dft",
                "name": {
                  "en": "Kohn–Sham density functional theory / DFT",
                  "ja": "Kohn–Sham密度汎関数法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kohn-sham-dft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kohn-sham-dft/?lang=ja"
                }
              },
              {
                "id": "electronic-bases",
                "name": {
                  "en": "Electronic-structure basis sets",
                  "ja": "電子状態計算の基底"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=ja"
                }
              },
              {
                "id": "scf",
                "name": {
                  "en": "Self-consistent field iteration / SCF",
                  "ja": "自己無撞着場反復（SCF）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=ja"
                }
              },
              {
                "id": "xc-functionals",
                "name": {
                  "en": "LDA, GGA and hybrid functionals",
                  "ja": "LDA・GGA・hybrid汎関数"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=ja"
                }
              },
              {
                "id": "pseudopotentials",
                "name": {
                  "en": "Pseudopotentials and PAW",
                  "ja": "擬ポテンシャル・PAW"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-periodic-he-dft",
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and comparison conditions",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF：参照・比較条件"
                },
                "note": {
                  "en": "Use stored independent DFTK, SCF, basis and k-point checks for a fixed small periodic He cell, limited to the pseudopotential and exchange-only LDA model.",
                  "ja": "固定した小周期Heセルの独立DFTK参照・SCF・基底・k点の保存検査を使います。擬ポテンシャルと交換のみLDAのモデル範囲に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "periodic-he-dft",
                "id": "periodic-he-reference-cards",
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "Finite-grid numerical reference Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
                  "ja": "有限格子の数値参照 人工2He・4電子・5bohrセル、局所のみのGTH、固定LDA_X+VWNとコード版です。 人工He2、4電子、5bohrセル。保存した幾何・局所GTH版・LDA_X+VWN/Libxc・PySCF/DFTK版をsaved-data/periodic-he-reference.jsonに固定。エネルギーhartree、力hartree/bohr。 既存の6力成分・エネルギー差分・Gaussian/PW比較の保存値照合です。電子計算の追加0回。新しい基底/k/カットオフ走査、一般物質、金属、長時間MDへ拡張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-he-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
                }
              },
              {
                "id": "validation-periodic-he-dft",
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and checks",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF：参照・検証"
                },
                "note": {
                  "en": "Separately executed DFTK plane-wave KS-LDA at Gamma and 2³ for the same model, with cutoff convergence saved. Different finite orbital bases are compared within a stated tolerance, without machine-precision claims.",
                  "ja": "別実行のDFTK平面波KS-LDA。Γ／2³で同一モデルを比較し、平面波打切り収束を保存。異なる有限軌道基底のため機械精度一致は要求しない。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=en#periodic-he-dft-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=ja#periodic-he-dft-ja-validation"
                }
              },
              {
                "context_execution_id": "periodic-he-dft",
                "id": "periodic-he-reference-cards",
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "Finite-grid numerical reference Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
                  "ja": "有限格子の数値参照 人工2He・4電子・5bohrセル、局所のみのGTH、固定LDA_X+VWNとコード版です。 人工He2、4電子、5bohrセル。保存した幾何・局所GTH版・LDA_X+VWN/Libxc・PySCF/DFTK版をsaved-data/periodic-he-reference.jsonに固定。エネルギーhartree、力hartree/bohr。 既存の6力成分・エネルギー差分・Gaussian/PW比較の保存値照合です。電子計算の追加0回。新しい基底/k/カットオフ走査、一般物質、金属、長時間MDへ拡張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-he-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
                }
              }
            ]
          },
          "id": "periodic-dft",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/periodic-dft/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/"
        },
        "title": {
          "en": "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
          "ja": "周期DFT：Γ点・k点積分・基底・SCFと独立参照"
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
        "pointer": "/chapters/periodic-dft",
        "record_sha256": "cd9b78aac3c834cb171ff4be7b927cc9c65739bb78144ecd52f7a8841be6d92f",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/periodic-dft/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference\". Linked methods: Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW; Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Local Kohn–Sham DFT; This execution’s formulation and conditions; Local Kohn–Sham DFT. Scope of linked resources: Representative local Kohn–Sham equations. Published examples cover spin-unpolarized exchange-only Dirac LDA for spherical helium and LDA exchange plus VWN5 correlation for fixed periodic He/He₂ cells. The radial atomic implementation and periodic PySCF workflows are separate series with different bases, boundaries and references. Inspect each input and validation record below; these examples do not validate GGA, hybrids, general materials or excited states. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and comparison conditions; Immutable periodic-helium energy and force reference audit; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and checks; Immutable periodic-helium energy and force reference audit. Scope of linked resources: Use stored independent DFTK, SCF, basis and k-point checks for a fixed small periodic He cell, limited to the pseudopotential and exchange-only LDA model. Linked code: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic electronic structure and k-point sampling — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — code and validation status. Scope of linked resources: Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-periodic-dft"
    },
    "coverage": "Resource metadata for chapter periodic-dft. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_periodic_dft.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-periodic-dft-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference\". Linked methods: Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW; Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Local Kohn–Sham DFT; This execution’s formulation and conditions; Local Kohn–Sham DFT. Scope of linked resources: Representative local Kohn–Sham equations. Published examples cover spin-unpolarized exchange-only Dirac LDA for spherical helium and LDA exchange plus VWN5 correlation for fixed periodic He/He₂ cells. The radial atomic implementation and periodic PySCF workflows are separate series with different bases, boundaries and references. Inspect each input and validation record below; these examples do not validate GGA, hybrids, general materials or excited states. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and comparison conditions; Immutable periodic-helium energy and force reference audit; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and checks; Immutable periodic-helium energy and force reference audit. Scope of linked resources: Use stored independent DFTK, SCF, basis and k-point checks for a fixed small periodic He cell, limited to the pseudopotential and exchange-only LDA model. Linked code: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic electronic structure and k-point sampling — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — code and validation status. Scope of linked resources: Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "periodic-dft",
          "周期DFT：Γ点・k点積分・基底・SCFと独立参照",
          "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
          "nma-chapter-periodic-dft"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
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
  "id": "nma-chapter-periodic-dft",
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
    "periodic-dft",
    "周期DFT：Γ点・k点積分・基底・SCFと独立参照",
    "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
    "nma-chapter-periodic-dft"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-periodic-dft",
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

# Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference

NaN metadata entry for the chapter "Periodic DFT: Γ points, k-point integration, basis sets, SCF and an independent reference". Linked methods: Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW; Periodic electronic structure and k-point sampling; Kohn–Sham density functional theory / DFT; Electronic-structure basis sets; Self-consistent field iteration / SCF; LDA, GGA and hybrid functionals; Pseudopotentials and PAW. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Local Kohn–Sham DFT; This execution’s formulation and conditions; Local Kohn–Sham DFT. Scope of linked resources: Representative local Kohn–Sham equations. Published examples cover spin-unpolarized exchange-only Dirac LDA for spherical helium and LDA exchange plus VWN5 correlation for fixed periodic He/He₂ cells. The radial atomic implementation and periodic PySCF workflows are separate series with different bases, boundaries and references. Inspect each input and validation record below; these examples do not validate GGA, hybrids, general materials or excited states. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and comparison conditions; Immutable periodic-helium energy and force reference audit; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and checks; Immutable periodic-helium energy and force reference audit. Scope of linked resources: Use stored independent DFTK, SCF, basis and k-point checks for a fixed small periodic He cell, limited to the pseudopotential and exchange-only LDA model. Linked code: Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic electronic structure and k-point sampling — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — code and validation status. Scope of linked resources: Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-periodic-dft
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/periodic-dft
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

周期DFT：Γ点・k点積分・基底・SCFと独立参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
