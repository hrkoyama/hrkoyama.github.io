---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Closed-shell HF for H₂: independent references, SCF residuals and basis refinement\". Linked methods: Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF; Configuration interaction / CI; Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Closed-shell Hartree–Fock equations; Stationary electronic Schrödinger equation; Unrestricted HF in a minimal two-electron model; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations. Scope of linked resources: Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and comparison conditions; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Scope of linked resources: Use independent RHF references and SCF/s-type-basis checks for a small fixed H₂ model. Agreement in finite-basis RHF is not agreement with a fully correlated exact molecular solution. Linked code: H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status. Scope of linked resources: Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "h2-hf",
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
      "en": "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
      "ja": "H₂分子の閉殻HF：独立参照・SCF残差・基底の収束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter h2-hf. See the original record for evidence and limitations."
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
        "id": "h2-hf",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "h2-rhf",
                "method_ids": [
                  "hartree-fock",
                  "electronic-bases",
                  "scf"
                ],
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
                },
                "note": {
                  "en": "Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation.",
                  "ja": "孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "h2-rhf-uhf-fci",
                "method_ids": [
                  "hartree-fock",
                  "configuration-interaction",
                  "scf"
                ],
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "note": {
                  "en": "Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis.",
                  "ja": "同じ最小基底H2の2固定幾何で、RHF/UHF/有限基底FCIとスピン対称性を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-h2-rhf",
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "h2-rhf",
                "id": "hartree-fock-model",
                "name": {
                  "en": "Closed-shell Hartree–Fock equations",
                  "ja": "閉殻Hartree–Fock方程式"
                },
                "note": {
                  "en": "Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "閉殻RHFの占有空間軌道の式で、非局所交換を含む。既存のHe局所還元とH2のRHF例を保持する。追加は固定H2/H3+の最小2電子模型で、UHF式は別の対応模型に明示する。一般多中心分子、開殻の大域安定性、完全基底や一般相関法の保証ではない。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hartree-fock-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hartree-fock-model-ja"
                }
              },
              {
                "context_problem_id": "h2-rhf",
                "id": "stationary-schrodinger",
                "name": {
                  "en": "Stationary electronic Schrödinger equation",
                  "ja": "電子の定常Schrödinger方程式"
                },
                "note": {
                  "en": "Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "固定核・非相対論の電子固有値問題。核間反発は電子Hamiltonianの外に加える。従来の水素型動径例を保持し、追加は1次元の箱/HOと3AO以下の2電子FCIに限定する。一般多電子系の直接解法や連続空間の厳密分子解の検証ではない。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#stationary-schrodinger-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#stationary-schrodinger-ja"
                }
              },
              {
                "context_problem_id": "h2-rhf",
                "id": "unrestricted-hartree-fock-model",
                "name": {
                  "en": "Unrestricted HF in a minimal two-electron model",
                  "ja": "最小2電子模型のスピン非制限HF"
                },
                "note": {
                  "en": "Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#unrestricted-hartree-fock-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#unrestricted-hartree-fock-model-ja"
                }
              },
              {
                "id": "formulation-h2-rhf",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Isolated two-electron RHF in finite s-Gaussian bases. Numerical convergence differs from RHF model error.",
                  "ja": "孤立2電子RHF・有限s型Gaussian基底。数値収束とRHF近似の誤差は別。"
                },
                "role": "approximation",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-h2-rhf-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-h2-rhf-ja"
                }
              },
              {
                "id": "hartree-fock-model",
                "name": {
                  "en": "Closed-shell Hartree–Fock equations",
                  "ja": "閉殻Hartree–Fock方程式"
                },
                "note": {
                  "en": "Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee.",
                  "ja": "閉殻RHFの占有空間軌道の式で、非局所交換を含む。既存のHe局所還元とH2のRHF例を保持する。追加は固定H2/H3+の最小2電子模型で、UHF式は別の対応模型に明示する。一般多中心分子、開殻の大域安定性、完全基底や一般相関法の保証ではない。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hartree-fock-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hartree-fock-model-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "h2-rhf",
                "image": {
                  "caption": {
                    "en": "Fixed-input H₂ RHF: separate geometry, s-basis sequence and SCF-tolerance comparisons. Reading states PySCF differences, histories and remaining finite-basis limits.",
                    "ja": "固定入力のH₂ RHF：核間距離・s型基底系列・SCF公差を分けて比較。PySCFとの差、反復履歴と有限基底の残る制約を解説。"
                  },
                  "height": 570,
                  "sha256": "ba6a00cf70bfffc53f66b874a12c783388858aa5277a44e7d5e323132b4bb31d",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/results/preview.png",
                  "width": 1120
                },
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "h2-rhf",
                "id": "hartree-fock",
                "name": {
                  "en": "Hartree–Fock",
                  "ja": "Hartree–Fock法"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja"
                }
              },
              {
                "context_problem_id": "h2-rhf",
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
                "context_problem_id": "h2-rhf",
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
                "context_problem_id": "h2-rhf",
                "id": "configuration-interaction",
                "name": {
                  "en": "Configuration interaction / CI",
                  "ja": "配置間相互作用（CI）"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=ja"
                }
              },
              {
                "id": "hartree-fock",
                "name": {
                  "en": "Hartree–Fock",
                  "ja": "Hartree–Fock法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-h2-rhf",
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and comparison conditions",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大：参照・比較条件"
                },
                "note": {
                  "en": "Use independent RHF references and SCF/s-type-basis checks for a small fixed H₂ model. Agreement in finite-basis RHF is not agreement with a fully correlated exact molecular solution.",
                  "ja": "小さな固定H₂モデルの独立RHF参照とSCF・s型基底の検査を使います。有限基底RHFの一致は完全な電子相関を含む厳密分子解の一致ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "h2-rhf",
                "id": "h2-rhf-uhf-fci",
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "note": {
                  "en": "Semi-analytic reference Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested.",
                  "ja": "半解析解 H-H距離1.4/3.0bohr、2電子、HごとにSTO-3G縮約s軌道を1個用います。 核間距離1.4/3.0bohr、全エネルギーhartree。各Hに同じ明示3primitiveのs型収縮を1つ置く2AO/2電子の固定部分空間。 2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h2-rhf-uhf-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h2-rhf-uhf-fci-ja"
                }
              },
              {
                "id": "validation-h2-rhf",
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and checks",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大：参照・検証"
                },
                "note": {
                  "en": "Independent PySCF imports no educational solver. Same-geometry, same-finite-basis RHF, not an exact correlated solution.",
                  "ja": "教育用コードをimportしない独立PySCF。同一幾何・同一有限基底のRHFであり、相関を含む厳密解ではありません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=en#h2-rhf-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=ja#h2-rhf-ja-validation"
                }
              },
              {
                "context_execution_id": "h2-rhf",
                "id": "h2-rhf-uhf-fci",
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "note": {
                  "en": "Semi-analytic reference Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested.",
                  "ja": "半解析解 H-H距離1.4/3.0bohr、2電子、HごとにSTO-3G縮約s軌道を1個用います。 核間距離1.4/3.0bohr、全エネルギーhartree。各Hに同じ明示3primitiveのs型収縮を1つ置く2AO/2電子の固定部分空間。 2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h2-rhf-uhf-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h2-rhf-uhf-fci-ja"
                }
              }
            ]
          },
          "id": "h2-hf",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/h2-hf/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/h2-hf/"
        },
        "title": {
          "en": "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
          "ja": "H₂分子の閉殻HF：独立参照・SCF残差・基底の収束"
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
        "pointer": "/chapters/h2-hf",
        "record_sha256": "f53b78fb4e1ec64c946a703b9010bddfb2ff30faa6d1ef8ebcbc89c52a241ce3",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/h2-hf/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/h2-hf/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Closed-shell HF for H₂: independent references, SCF residuals and basis refinement\". Linked methods: Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF; Configuration interaction / CI; Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Closed-shell Hartree–Fock equations; Stationary electronic Schrödinger equation; Unrestricted HF in a minimal two-electron model; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations. Scope of linked resources: Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and comparison conditions; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Scope of linked resources: Use independent RHF references and SCF/s-type-basis checks for a small fixed H₂ model. Agreement in finite-basis RHF is not agreement with a fully correlated exact molecular solution. Linked code: H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status. Scope of linked resources: Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-h2-hf"
    },
    "coverage": "Resource metadata for chapter h2-hf. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_h2_hf.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-h2-hf-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Closed-shell HF for H₂: independent references, SCF residuals and basis refinement\". Linked methods: Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF; Configuration interaction / CI; Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Closed-shell Hartree–Fock equations; Stationary electronic Schrödinger equation; Unrestricted HF in a minimal two-electron model; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations. Scope of linked resources: Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and comparison conditions; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Scope of linked resources: Use independent RHF references and SCF/s-type-basis checks for a small fixed H₂ model. Agreement in finite-basis RHF is not agreement with a fully correlated exact molecular solution. Linked code: H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status. Scope of linked resources: Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "h2-hf",
          "H₂分子の閉殻HF：独立参照・SCF残差・基底の収束",
          "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
          "nma-chapter-h2-hf"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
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
  "id": "nma-chapter-h2-hf",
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
    "h2-hf",
    "H₂分子の閉殻HF：独立参照・SCF残差・基底の収束",
    "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
    "nma-chapter-h2-hf"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-h2-hf",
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

# Closed-shell HF for H₂: independent references, SCF residuals and basis refinement

NaN metadata entry for the chapter "Closed-shell HF for H₂: independent references, SCF residuals and basis refinement". Linked methods: Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF; Configuration interaction / CI; Hartree–Fock; Electronic-structure basis sets; Self-consistent field iteration / SCF. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Closed-shell Hartree–Fock equations; Stationary electronic Schrödinger equation; Unrestricted HF in a minimal two-electron model; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations. Scope of linked resources: Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and comparison conditions; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Scope of linked resources: Use independent RHF references and SCF/s-type-basis checks for a small fixed H₂ model. Agreement in finite-basis RHF is not agreement with a fully correlated exact molecular solution. Linked code: H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status. Scope of linked resources: Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-h2-hf
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/h2-hf
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

H₂分子の閉殻HF：独立参照・SCF残差・基底の収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
