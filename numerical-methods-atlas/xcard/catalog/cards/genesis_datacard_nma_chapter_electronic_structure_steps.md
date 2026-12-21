---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Electronic structure: determine operators, amplitudes and orbitals\". Linked methods: Hartree–Fock; Pulay / DIIS acceleration; Pseudopotentials and PAW; Coupled cluster / CCSD(T); CASSCF and multireference methods; Time-dependent density functional theory / TDDFT; Quantum Monte Carlo; DMRG and tensor networks; Car–Parrinello molecular dynamics / CPMD. Linked code: Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Hartree–Fock — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Pseudopotentials and PAW — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Car–Parrinello molecular dynamics / CPMD — code and checks. Scope of linked resources: Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "electronic-structure-steps",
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
      "en": "Electronic structure: determine operators, amplitudes and orbitals",
      "ja": "電子状態：演算子・振幅・軌道を決める式"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter electronic-structure-steps. See the original record for evidence and limitations."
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
        "id": "electronic-structure-steps",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "id": "method-hartree-fock",
                "method_ids": [
                  "hartree-fock"
                ],
                "name": {
                  "en": "Hartree–Fock — code and checks",
                  "ja": "Hartree–Fock法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja#method-execution-ja"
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
                "id": "method-pseudopotentials",
                "method_ids": [
                  "pseudopotentials"
                ],
                "name": {
                  "en": "Pseudopotentials and PAW — code and checks",
                  "ja": "擬ポテンシャル・PAW：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja#method-execution-ja"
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
                "id": "method-car-parrinello-md",
                "method_ids": [
                  "car-parrinello-md"
                ],
                "name": {
                  "en": "Car–Parrinello molecular dynamics / CPMD — code and checks",
                  "ja": "カー–パリネロ法（CPMD）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "hartree-fock",
                "name": {
                  "en": "Hartree–Fock",
                  "ja": "Hartree–Fock法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja"
                }
              },
              {
                "id": "diis",
                "name": {
                  "en": "Pulay / DIIS acceleration",
                  "ja": "Pulay / DIIS加速"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/diis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/diis/?lang=ja"
                }
              },
              {
                "id": "pseudopotentials",
                "name": {
                  "en": "Pseudopotentials and PAW",
                  "ja": "擬ポテンシャル・PAW"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja"
                }
              },
              {
                "id": "coupled-cluster",
                "name": {
                  "en": "Coupled cluster / CCSD(T)",
                  "ja": "結合クラスター・CCSD(T)"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/coupled-cluster/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/coupled-cluster/?lang=ja"
                }
              },
              {
                "id": "multireference",
                "name": {
                  "en": "CASSCF and multireference methods",
                  "ja": "CASSCF・多参照法"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multireference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multireference/?lang=ja"
                }
              },
              {
                "id": "tddft",
                "name": {
                  "en": "Time-dependent density functional theory / TDDFT",
                  "ja": "時間依存DFT"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tddft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tddft/?lang=ja"
                }
              },
              {
                "id": "quantum-monte-carlo",
                "name": {
                  "en": "Quantum Monte Carlo",
                  "ja": "量子Monte Carlo"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quantum-monte-carlo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quantum-monte-carlo/?lang=ja"
                }
              },
              {
                "id": "dmrg",
                "name": {
                  "en": "DMRG and tensor networks",
                  "ja": "DMRG・テンソルネットワーク"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dmrg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dmrg/?lang=ja"
                }
              },
              {
                "id": "car-parrinello-md",
                "name": {
                  "en": "Car–Parrinello molecular dynamics / CPMD",
                  "ja": "カー–パリネロ法（CPMD）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "electronic-structure-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/"
        },
        "title": {
          "en": "Electronic structure: determine operators, amplitudes and orbitals",
          "ja": "電子状態：演算子・振幅・軌道を決める式"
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
        "pointer": "/chapters/electronic-structure-steps",
        "record_sha256": "028cb0924b0f93c57f3b0d546fc252a03ba81e950dcbaef4bc9c0c0c5aefe690",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Electronic structure: determine operators, amplitudes and orbitals\". Linked methods: Hartree–Fock; Pulay / DIIS acceleration; Pseudopotentials and PAW; Coupled cluster / CCSD(T); CASSCF and multireference methods; Time-dependent density functional theory / TDDFT; Quantum Monte Carlo; DMRG and tensor networks; Car–Parrinello molecular dynamics / CPMD. Linked code: Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Hartree–Fock — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Pseudopotentials and PAW — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Car–Parrinello molecular dynamics / CPMD — code and checks. Scope of linked resources: Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.",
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
      "title": "Electronic structure: determine operators, amplitudes and orbitals",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-electronic-structure-steps"
    },
    "coverage": "Resource metadata for chapter electronic-structure-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_electronic_structure_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-electronic-structure-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Electronic structure: determine operators, amplitudes and orbitals\". Linked methods: Hartree–Fock; Pulay / DIIS acceleration; Pseudopotentials and PAW; Coupled cluster / CCSD(T); CASSCF and multireference methods; Time-dependent density functional theory / TDDFT; Quantum Monte Carlo; DMRG and tensor networks; Car–Parrinello molecular dynamics / CPMD. Linked code: Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Hartree–Fock — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Pseudopotentials and PAW — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Car–Parrinello molecular dynamics / CPMD — code and checks. Scope of linked resources: Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.",
        "keywords": [
          "chapter",
          "electronic-structure-steps",
          "電子状態：演算子・振幅・軌道を決める式",
          "Electronic structure: determine operators, amplitudes and orbitals",
          "nma-chapter-electronic-structure-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Electronic structure: determine operators, amplitudes and orbitals",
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
  "id": "nma-chapter-electronic-structure-steps",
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
    "electronic-structure-steps",
    "電子状態：演算子・振幅・軌道を決める式",
    "Electronic structure: determine operators, amplitudes and orbitals",
    "nma-chapter-electronic-structure-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Electronic structure: determine operators, amplitudes and orbitals",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-electronic-structure-steps",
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

# Electronic structure: determine operators, amplitudes and orbitals

NaN metadata entry for the chapter "Electronic structure: determine operators, amplitudes and orbitals". Linked methods: Hartree–Fock; Pulay / DIIS acceleration; Pseudopotentials and PAW; Coupled cluster / CCSD(T); CASSCF and multireference methods; Time-dependent density functional theory / TDDFT; Quantum Monte Carlo; DMRG and tensor networks; Car–Parrinello molecular dynamics / CPMD. Linked code: Helium: closed-shell HF and exchange-only LDA; Hydrogenic formulas and immutable finite-basis helium reference cards; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Hartree–Fock — code and checks; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Pseudopotentials and PAW — code and checks; A two-state BO / CP-type model with a short nuclear thermostat coupling; Car–Parrinello molecular dynamics / CPMD — code and checks. Scope of linked resources: Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.

## Identity and scope

- Card ID: nma-chapter-electronic-structure-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/electronic-structure-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

電子状態：演算子・振幅・軌道を決める式



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
