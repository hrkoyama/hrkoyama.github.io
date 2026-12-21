---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Quantum chemistry and DFT: approximations and equations\". Linked methods: Schrodinger eigenproblems; Electronic-structure basis sets; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Band symmetry groups and irreducible representations; MP2 perturbation theory; Configuration interaction / CI; Born–Oppenheimer molecular dynamics / BOMD. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Time-dependent Kohn–Sham equations. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; A three-wave periodic projector and Fermi-occupation model; Schrodinger eigenproblems — code and checks; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Electronic-structure basis sets — code and checks; Helium: closed-shell HF and exchange-only LDA; Immutable periodic-helium energy and force reference audit; Kohn–Sham density functional theory / DFT — code and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Self-consistent field iteration / SCF — code and checks; Coulomb and Hartree potentials — code and checks; LDA, GGA and hybrid functionals — code and checks; MP2 perturbation theory — code and checks; Configuration interaction / CI — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Born–Oppenheimer molecular dynamics / BOMD — code and checks. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "quantum-chemistry",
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
      "en": "Quantum chemistry and DFT: approximations and equations",
      "ja": "量子化学・DFT：何を近似し、何を解くか"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter quantum-chemistry. See the original record for evidence and limitations."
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
        "id": "quantum-chemistry",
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
                "availability": "run",
                "id": "quantum-box-ho",
                "method_ids": [
                  "schrodinger"
                ],
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "note": {
                  "en": "Compare low stationary eigenpairs of a1D box and harmonic oscillator, with finite-domain and mesh sensitivity.",
                  "ja": "1次元の箱と量子調和振動子で、低3固有対と有限領域・格子の影響を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "periodic-projector-occupations",
                "method_ids": [
                  "schrodinger",
                  "pseudopotentials"
                ],
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "note": {
                  "en": "Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model.",
                  "ja": "3平面波の小周期模型で、非局所projectorと有限温度占有・力を示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-schrodinger",
                "method_ids": [
                  "schrodinger"
                ],
                "name": {
                  "en": "Schrodinger eigenproblems — code and checks",
                  "ja": "Schrödinger固有値問題：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja#method-execution-ja"
                }
              },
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
                "id": "method-electronic-bases",
                "method_ids": [
                  "electronic-bases"
                ],
                "name": {
                  "en": "Electronic-structure basis sets — code and checks",
                  "ja": "電子状態計算の基底：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=ja#method-execution-ja"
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
                "id": "periodic-he-reference-cards",
                "method_ids": [
                  "kohn-sham-dft",
                  "pseudopotentials"
                ],
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "Map saved periodic-He energies and six-coordinate forces to unchanged independent references and criteria.",
                  "ja": "既存周期Heのエネルギーと6座標力を、保存参照と元の受入基準へ対応付けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-kohn-sham-dft",
                "method_ids": [
                  "kohn-sham-dft"
                ],
                "name": {
                  "en": "Kohn–Sham density functional theory / DFT — code and checks",
                  "ja": "Kohn–Sham密度汎関数法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kohn-sham-dft/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kohn-sham-dft/?lang=ja#method-execution-ja"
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
                "availability": "run",
                "id": "h3plus-mp2-fci",
                "method_ids": [
                  "hartree-fock",
                  "mp2",
                  "configuration-interaction",
                  "scf"
                ],
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "note": {
                  "en": "Demonstrate RHF, MP2 and finite-basis FCI for a tiny fixed three-center H3+ molecule.",
                  "ja": "固定三角形H3+の3中心小分子で、RHF/MP2/有限基底FCIを示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-scf",
                "method_ids": [
                  "scf"
                ],
                "name": {
                  "en": "Self-consistent field iteration / SCF — code and checks",
                  "ja": "自己無撞着場反復（SCF）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-hartree-poisson",
                "method_ids": [
                  "hartree-poisson"
                ],
                "name": {
                  "en": "Coulomb and Hartree potentials — code and checks",
                  "ja": "Coulomb・Hartreeポテンシャル：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-poisson/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-poisson/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-xc-functionals",
                "method_ids": [
                  "xc-functionals"
                ],
                "name": {
                  "en": "LDA, GGA and hybrid functionals — code and checks",
                  "ja": "LDA・GGA・hybrid汎関数：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-mp2",
                "method_ids": [
                  "mp2"
                ],
                "name": {
                  "en": "MP2 perturbation theory — code and checks",
                  "ja": "MP2摂動論：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-configuration-interaction",
                "method_ids": [
                  "configuration-interaction"
                ],
                "name": {
                  "en": "Configuration interaction / CI — code and checks",
                  "ja": "配置間相互作用（CI）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "two-state-bo-cp-ou",
                "method_ids": [
                  "born-oppenheimer-md",
                  "car-parrinello-md",
                  "langevin-thermostat",
                  "verlet"
                ],
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.",
                  "ja": "電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-born-oppenheimer-md",
                "method_ids": [
                  "born-oppenheimer-md"
                ],
                "name": {
                  "en": "Born–Oppenheimer molecular dynamics / BOMD — code and checks",
                  "ja": "Born–Oppenheimer分子動力学（BOMD）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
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
              },
              {
                "id": "time-dependent-kohn-sham",
                "name": {
                  "en": "Time-dependent Kohn–Sham equations",
                  "ja": "時間依存Kohn–Sham方程式"
                },
                "note": {
                  "en": "Representative local time-dependent KS equations. Distinguish initial-state dependence, exchange-correlation memory and adiabatic approximations. No dedicated real-time or response implementation is published.",
                  "ja": "局所時間依存KSの代表形。初期状態、交換相関の記憶効果、断熱近似を区別する。実時間と線形応答の専用実装は未公開。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#time-dependent-kohn-sham-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#time-dependent-kohn-sham-ja"
                }
              }
            ],
            "figures": [],
            "methods": [
              {
                "id": "schrodinger",
                "name": {
                  "en": "Schrodinger eigenproblems",
                  "ja": "Schrödinger固有値問題"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja"
                }
              },
              {
                "id": "electronic-bases",
                "name": {
                  "en": "Electronic-structure basis sets",
                  "ja": "電子状態計算の基底"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/electronic-bases/?lang=ja"
                }
              },
              {
                "id": "kohn-sham-dft",
                "name": {
                  "en": "Kohn–Sham density functional theory / DFT",
                  "ja": "Kohn–Sham密度汎関数法"
                },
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
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/xc-functionals/?lang=ja"
                }
              },
              {
                "id": "band-symmetry",
                "name": {
                  "en": "Band symmetry groups and irreducible representations",
                  "ja": "バンド計算の対称群・既約表現"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/band-symmetry/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/band-symmetry/?lang=ja"
                }
              },
              {
                "id": "mp2",
                "name": {
                  "en": "MP2 perturbation theory",
                  "ja": "MP2摂動論"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=ja"
                }
              },
              {
                "id": "configuration-interaction",
                "name": {
                  "en": "Configuration interaction / CI",
                  "ja": "配置間相互作用（CI）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=ja"
                }
              },
              {
                "id": "born-oppenheimer-md",
                "name": {
                  "en": "Born–Oppenheimer molecular dynamics / BOMD",
                  "ja": "Born–Oppenheimer分子動力学（BOMD）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "quantum-chemistry",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-chemistry/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/"
        },
        "title": {
          "en": "Quantum chemistry and DFT: approximations and equations",
          "ja": "量子化学・DFT：何を近似し、何を解くか"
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
        "pointer": "/chapters/quantum-chemistry",
        "record_sha256": "f9fcc908877675a4ef80c0ef1855baf772e0c771f9237e1c0ae406a3183b35fc",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-chemistry/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Quantum chemistry and DFT: approximations and equations\". Linked methods: Schrodinger eigenproblems; Electronic-structure basis sets; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Band symmetry groups and irreducible representations; MP2 perturbation theory; Configuration interaction / CI; Born–Oppenheimer molecular dynamics / BOMD. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Time-dependent Kohn–Sham equations. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; A three-wave periodic projector and Fermi-occupation model; Schrodinger eigenproblems — code and checks; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Electronic-structure basis sets — code and checks; Helium: closed-shell HF and exchange-only LDA; Immutable periodic-helium energy and force reference audit; Kohn–Sham density functional theory / DFT — code and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Self-consistent field iteration / SCF — code and checks; Coulomb and Hartree potentials — code and checks; LDA, GGA and hybrid functionals — code and checks; MP2 perturbation theory — code and checks; Configuration interaction / CI — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Born–Oppenheimer molecular dynamics / BOMD — code and checks. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.",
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
      "title": "Quantum chemistry and DFT: approximations and equations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-quantum-chemistry"
    },
    "coverage": "Resource metadata for chapter quantum-chemistry. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_quantum_chemistry.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-quantum-chemistry-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Quantum chemistry and DFT: approximations and equations\". Linked methods: Schrodinger eigenproblems; Electronic-structure basis sets; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Band symmetry groups and irreducible representations; MP2 perturbation theory; Configuration interaction / CI; Born–Oppenheimer molecular dynamics / BOMD. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Time-dependent Kohn–Sham equations. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; A three-wave periodic projector and Fermi-occupation model; Schrodinger eigenproblems — code and checks; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Electronic-structure basis sets — code and checks; Helium: closed-shell HF and exchange-only LDA; Immutable periodic-helium energy and force reference audit; Kohn–Sham density functional theory / DFT — code and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Self-consistent field iteration / SCF — code and checks; Coulomb and Hartree potentials — code and checks; LDA, GGA and hybrid functionals — code and checks; MP2 perturbation theory — code and checks; Configuration interaction / CI — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Born–Oppenheimer molecular dynamics / BOMD — code and checks. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.",
        "keywords": [
          "chapter",
          "quantum-chemistry",
          "量子化学・DFT：何を近似し、何を解くか",
          "Quantum chemistry and DFT: approximations and equations",
          "nma-chapter-quantum-chemistry"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Quantum chemistry and DFT: approximations and equations",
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
  "id": "nma-chapter-quantum-chemistry",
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
    "quantum-chemistry",
    "量子化学・DFT：何を近似し、何を解くか",
    "Quantum chemistry and DFT: approximations and equations",
    "nma-chapter-quantum-chemistry"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Quantum chemistry and DFT: approximations and equations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-quantum-chemistry",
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

# Quantum chemistry and DFT: approximations and equations

NaN metadata entry for the chapter "Quantum chemistry and DFT: approximations and equations". Linked methods: Schrodinger eigenproblems; Electronic-structure basis sets; Kohn–Sham density functional theory / DFT; Self-consistent field iteration / SCF; Coulomb and Hartree potentials; LDA, GGA and hybrid functionals; Band symmetry groups and irreducible representations; MP2 perturbation theory; Configuration interaction / CI; Born–Oppenheimer molecular dynamics / BOMD. Linked equations: Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; Time-dependent Kohn–Sham equations. Scope of linked resources: Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Linked code: Hydrogenic atoms: analytic references and grid refinement; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; A three-wave periodic projector and Fermi-occupation model; Schrodinger eigenproblems — code and checks; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Electronic-structure basis sets — code and checks; Helium: closed-shell HF and exchange-only LDA; Immutable periodic-helium energy and force reference audit; Kohn–Sham density functional theory / DFT — code and checks; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Self-consistent field iteration / SCF — code and checks; Coulomb and Hartree potentials — code and checks; LDA, GGA and hybrid functionals — code and checks; MP2 perturbation theory — code and checks; Configuration interaction / CI — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Born–Oppenheimer molecular dynamics / BOMD — code and checks. Scope of linked resources: Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.

## Identity and scope

- Card ID: nma-chapter-quantum-chemistry
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/quantum-chemistry
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

量子化学・DFT：何を近似し、何を解くか



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
