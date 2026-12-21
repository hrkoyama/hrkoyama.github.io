---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Hydrogenic atoms and helium: runnable validation examples\". Linked methods: Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Schrodinger eigenproblems; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Hydrogenic radial eigenproblems — references and comparison conditions; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — references and comparison conditions; Hydrogenic formulas and immutable finite-basis helium reference cards; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic atoms: analytic references and grid refinement — references and checks; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium: closed-shell HF and exchange-only LDA — references and checks; Hydrogenic formulas and immutable finite-basis helium reference cards. Scope of linked resources: Compare with analytic hydrogenic eigenenergies/orbitals and separate finite-radius truncation from mesh error using existing fixed inputs and stored results. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic radial eigenproblems — code and validation status; Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Linked figures: Hydrogenic radial eigenproblems; Helium ground state: closed-shell HF and exchange-only LDA. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "quantum-atoms",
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
      "en": "Hydrogenic atoms and helium: runnable validation examples",
      "ja": "水素型原子とHe：実行・検証例"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter quantum-atoms. See the original record for evidence and limitations."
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
        "id": "quantum-atoms",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "hydrogenic-atoms",
                "method_ids": [
                  "schrodinger"
                ],
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement",
                  "ja": "水素型原子：解析解と格子収束"
                },
                "note": {
                  "en": "Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.",
                  "ja": "孤立した1電子のH・He⁺について、1s・2s・2p・3dのエネルギーと動径軌道を解析解と比較します。多電子原子や分子の直接解法ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/hydrogenic-atoms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/hydrogenic-atoms/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-hydrogenic-atoms",
                "name": {
                  "en": "Hydrogenic radial eigenproblems — code and validation status",
                  "ja": "水素型原子の動径固有値問題：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja#code-ja"
                }
              },
              {
                "availability": "run",
                "id": "helium-ground-state",
                "method_ids": [
                  "hartree-fock",
                  "kohn-sham-dft",
                  "scf",
                  "hartree-poisson",
                  "xc-functionals"
                ],
                "name": {
                  "en": "Helium: closed-shell HF and exchange-only LDA",
                  "ja": "He：閉殻HF・交換のみLDA"
                },
                "note": {
                  "en": "Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.",
                  "ja": "Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "atomic-reference-cards",
                "method_ids": [
                  "schrodinger",
                  "hartree-fock",
                  "kohn-sham-dft"
                ],
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Map existing H/He formulas and saved finite-basis references to units, normalization and model limits.",
                  "ja": "既存H/Heの式と保存参照を、単位・規格化・模型の限界とともに示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-helium-ground-state",
                "name": {
                  "en": "Helium ground state: closed-shell HF and exchange-only LDA — code and validation status",
                  "ja": "He基底状態：閉殻HF・交換のみLDA：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "hydrogenic-atoms",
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
                "context_problem_id": "helium-ground-state",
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
                "context_problem_id": "helium-ground-state",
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
                "context_problem_id": "helium-ground-state",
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
                "id": "formulation-hydrogenic-atoms",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "One-electron stationary radial problem in atomic units. A finite radial box with zero Dirichlet boundaries is compared with infinite-domain hydrogenic analytic references; not a general many-electron, molecular or periodic solver.",
                  "ja": "原子単位の1電子・定常動径問題。計算は有限半径箱の零Dirichlet境界を使い、無限領域の水素型解析解と比較する。一般多電子・分子・周期系の解法を意味しない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-hydrogenic-atoms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-hydrogenic-atoms-ja"
                }
              },
              {
                "id": "stationary-schrodinger",
                "name": {
                  "en": "Stationary electronic Schrödinger equation",
                  "ja": "電子の定常Schrödinger方程式"
                },
                "note": {
                  "en": "Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules.",
                  "ja": "固定核・非相対論の電子固有値問題。核間反発は電子Hamiltonianの外に加える。従来の水素型動径例を保持し、追加は1次元の箱/HOと3AO以下の2電子FCIに限定する。一般多電子系の直接解法や連続空間の厳密分子解の検証ではない。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#stationary-schrodinger-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#stationary-schrodinger-ja"
                }
              },
              {
                "id": "formulation-helium-ground-state",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Atomic-unit radial equations restricted to isolated spherical closed-shell 1s² helium. The RHF vH/2 form is specific to two electrons sharing one spatial orbital. LDA is exchange-only, without correlation; no UHF, GGA, hybrid, general molecular or periodic-DFT example.",
                  "ja": "孤立・球対称・閉殻1s²に限定した原子単位の動径式。RHFのvH/2は2電子同一空間軌道に特有。LDAは交換のみで相関なし。UHF、GGA、hybrid、一般分子・周期DFTの実行例ではない。"
                },
                "role": "approximation",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-helium-ground-state-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-helium-ground-state-ja"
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
                "id": "hydrogenic-atoms",
                "image": {
                  "caption": {
                    "en": "Computed from the public atomic-code fixed inputs, with conditions, CSV profiles, convergence checks and independent references linked in the reading.",
                    "ja": "公開した原子計算コードの固定入力から計算。条件・CSV・収束検査・独立参照を解説先に保存。"
                  },
                  "height": 570,
                  "sha256": "2f1ea60a391f26c8fd086999e56155ed1bf3bc5c5b80c6d9f2c44ee2c5dca1cf",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/quantum-atoms/hydrogenic.png",
                  "width": 960
                },
                "name": {
                  "en": "Hydrogenic radial eigenproblems",
                  "ja": "水素型原子の動径固有値問題"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja"
                }
              },
              {
                "id": "helium-ground-state",
                "image": {
                  "caption": {
                    "en": "Computed from the public atomic-code fixed inputs, with conditions, CSV profiles, convergence checks and independent references linked in the reading.",
                    "ja": "公開した原子計算コードの固定入力から計算。条件・CSV・収束検査・独立参照を解説先に保存。"
                  },
                  "height": 570,
                  "sha256": "8ff2541771b6db954c2d5dd8fc1c57edb7f720b90405ad6084d20394cda211e6",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/quantum-atoms/helium.png",
                  "width": 960
                },
                "name": {
                  "en": "Helium ground state: closed-shell HF and exchange-only LDA",
                  "ja": "He基底状態：閉殻HF・交換のみLDA"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "hydrogenic-atoms",
                "id": "schrodinger",
                "name": {
                  "en": "Schrodinger eigenproblems",
                  "ja": "Schrödinger固有値問題"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja"
                }
              },
              {
                "context_problem_id": "helium-ground-state",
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
                "context_problem_id": "helium-ground-state",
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
                "context_problem_id": "helium-ground-state",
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
                "context_problem_id": "helium-ground-state",
                "id": "hartree-poisson",
                "name": {
                  "en": "Coulomb and Hartree potentials",
                  "ja": "Coulomb・Hartreeポテンシャル"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-poisson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-poisson/?lang=ja"
                }
              },
              {
                "context_problem_id": "helium-ground-state",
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
                "context_problem_id": "helium-ground-state",
                "id": "schrodinger",
                "name": {
                  "en": "Schrodinger eigenproblems",
                  "ja": "Schrödinger固有値問題"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja"
                }
              },
              {
                "id": "schrodinger",
                "name": {
                  "en": "Schrodinger eigenproblems",
                  "ja": "Schrödinger固有値問題"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja"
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
                "id": "hartree-poisson",
                "name": {
                  "en": "Coulomb and Hartree potentials",
                  "ja": "Coulomb・Hartreeポテンシャル"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-poisson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-poisson/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-hydrogenic-atoms",
                "name": {
                  "en": "Hydrogenic radial eigenproblems — references and comparison conditions",
                  "ja": "水素型原子の動径固有値問題：参照・比較条件"
                },
                "note": {
                  "en": "Compare with analytic hydrogenic eigenenergies/orbitals and separate finite-radius truncation from mesh error using existing fixed inputs and stored results. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "水素型原子の解析的な固有エネルギー・軌道と比較し、有限半径打切りと格子誤差を分けます。既存の固定入力・保存結果を参照します。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "hydrogenic-atoms",
                "id": "hydrogenic-coulomb-reference",
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement",
                  "ja": "水素型原子：解析解と格子収束"
                },
                "note": {
                  "en": "Analytic reference Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "解析解 非相対論・無限質量の点核。核電荷Z=1,2。縮約動径軌道を一様格子の2次中心差分で離散化。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hydrogenic-coulomb-reference-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hydrogenic-coulomb-reference-ja"
                }
              },
              {
                "context_problem_id": "hydrogenic-atoms",
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
                  "ja": "有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。 参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              },
              {
                "id": "problem-helium-ground-state",
                "name": {
                  "en": "Helium ground state: closed-shell HF and exchange-only LDA — references and comparison conditions",
                  "ja": "He基底状態：閉殻HF・交換のみLDA：参照・比較条件"
                },
                "note": {
                  "en": "Check independent closed-shell HF/exchange-only LDA references, SCF residuals, electron number and mesh refinement. Approximate-functional solutions are not labeled exact many-body helium solutions.",
                  "ja": "閉殻HF・交換のみLDAの独立参照、SCF残差・電子数・格子収束を確認します。近似汎関数の解を厳密なHe多体解とは呼びません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "helium-ground-state",
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
                  "ja": "有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。 参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              },
              {
                "id": "hydrogenic-coulomb-reference",
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement",
                  "ja": "水素型原子：解析解と格子収束"
                },
                "note": {
                  "en": "Analytic reference Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.",
                  "ja": "解析解 非相対論・無限質量の点核。核電荷Z=1,2。縮約動径軌道を一様格子の2次中心差分で離散化。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hydrogenic-coulomb-reference-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hydrogenic-coulomb-reference-ja"
                }
              },
              {
                "id": "validation-hydrogenic-atoms",
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement — references and checks",
                  "ja": "水素型原子：解析解と格子収束：参照・検証"
                },
                "note": {
                  "en": "E_n=−Z²/(2n²) and Laguerre radial solutions, separating finite-grid and finite-box error.",
                  "ja": "E_n=−Z²/(2n²)とLaguerre動径解。有限格子の誤差と箱の誤差を分ける。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/hydrogenic-atoms/?lang=en#hydrogenic-atoms-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/hydrogenic-atoms/?lang=ja#hydrogenic-atoms-ja-validation"
                }
              },
              {
                "context_execution_id": "hydrogenic-atoms",
                "id": "hydrogenic-coulomb-reference",
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement",
                  "ja": "水素型原子：解析解と格子収束"
                },
                "note": {
                  "en": "Analytic reference Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "解析解 非相対論・無限質量の点核。核電荷Z=1,2。縮約動径軌道を一様格子の2次中心差分で離散化。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hydrogenic-coulomb-reference-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hydrogenic-coulomb-reference-ja"
                }
              },
              {
                "context_execution_id": "hydrogenic-atoms",
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
                  "ja": "有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。 参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              },
              {
                "id": "validation-helium-ground-state",
                "name": {
                  "en": "Helium: closed-shell HF and exchange-only LDA — references and checks",
                  "ja": "He：閉殻HF・交換のみLDA：参照・検証"
                },
                "note": {
                  "en": "PySCF 2.11.0 / Libxc finite-Gaussian references. Distinguish extrapolation, finite-grid values and references. Regenerating the independent reference is outside this measured runner.",
                  "ja": "PySCF 2.11.0 / LibxcのGaussian基底参照。外挿値・有限格子値・参照を区別。参照scriptの再実行は今回の共通runnerの測定に含まない。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=en#helium-ground-state-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=ja#helium-ground-state-ja-validation"
                }
              },
              {
                "context_execution_id": "helium-ground-state",
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
                  "ja": "有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。 参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              }
            ]
          },
          "id": "quantum-atoms",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/"
        },
        "title": {
          "en": "Hydrogenic atoms and helium: runnable validation examples",
          "ja": "水素型原子とHe：実行・検証例"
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
        "pointer": "/chapters/quantum-atoms",
        "record_sha256": "c24063b0666a0f230dcb3aa6fbced1cd41f2ec8e1cc7ca59e0f47d3a269feae0",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Hydrogenic atoms and helium: runnable validation examples\". Linked methods: Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Schrodinger eigenproblems; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Hydrogenic radial eigenproblems — references and comparison conditions; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — references and comparison conditions; Hydrogenic formulas and immutable finite-basis helium reference cards; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic atoms: analytic references and grid refinement — references and checks; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium: closed-shell HF and exchange-only LDA — references and checks; Hydrogenic formulas and immutable finite-basis helium reference cards. Scope of linked resources: Compare with analytic hydrogenic eigenenergies/orbitals and separate finite-radius truncation from mesh error using existing fixed inputs and stored results. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic radial eigenproblems — code and validation status; Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Linked figures: Hydrogenic radial eigenproblems; Helium ground state: closed-shell HF and exchange-only LDA. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Hydrogenic atoms and helium: runnable validation examples",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-quantum-atoms"
    },
    "coverage": "Resource metadata for chapter quantum-atoms. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_quantum_atoms.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-quantum-atoms-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Hydrogenic atoms and helium: runnable validation examples\". Linked methods: Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Schrodinger eigenproblems; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Hydrogenic radial eigenproblems — references and comparison conditions; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — references and comparison conditions; Hydrogenic formulas and immutable finite-basis helium reference cards; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic atoms: analytic references and grid refinement — references and checks; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium: closed-shell HF and exchange-only LDA — references and checks; Hydrogenic formulas and immutable finite-basis helium reference cards. Scope of linked resources: Compare with analytic hydrogenic eigenenergies/orbitals and separate finite-radius truncation from mesh error using existing fixed inputs and stored results. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic radial eigenproblems — code and validation status; Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Linked figures: Hydrogenic radial eigenproblems; Helium ground state: closed-shell HF and exchange-only LDA. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "quantum-atoms",
          "水素型原子とHe：実行・検証例",
          "Hydrogenic atoms and helium: runnable validation examples",
          "nma-chapter-quantum-atoms"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Hydrogenic atoms and helium: runnable validation examples",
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
  "id": "nma-chapter-quantum-atoms",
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
    "quantum-atoms",
    "水素型原子とHe：実行・検証例",
    "Hydrogenic atoms and helium: runnable validation examples",
    "nma-chapter-quantum-atoms"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Hydrogenic atoms and helium: runnable validation examples",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-quantum-atoms",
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

# Hydrogenic atoms and helium: runnable validation examples

NaN metadata entry for the chapter "Hydrogenic atoms and helium: runnable validation examples". Linked methods: Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Schrodinger eigenproblems; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; This execution’s formulation and conditions; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Hydrogenic radial eigenproblems — references and comparison conditions; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — references and comparison conditions; Hydrogenic formulas and immutable finite-basis helium reference cards; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic atoms: analytic references and grid refinement — references and checks; Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium: closed-shell HF and exchange-only LDA — references and checks; Hydrogenic formulas and immutable finite-basis helium reference cards. Scope of linked resources: Compare with analytic hydrogenic eigenenergies/orbitals and separate finite-radius truncation from mesh error using existing fixed inputs and stored results. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic radial eigenproblems — code and validation status; Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Linked figures: Hydrogenic radial eigenproblems; Helium ground state: closed-shell HF and exchange-only LDA. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-quantum-atoms
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/quantum-atoms
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

水素型原子とHe：実行・検証例



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
