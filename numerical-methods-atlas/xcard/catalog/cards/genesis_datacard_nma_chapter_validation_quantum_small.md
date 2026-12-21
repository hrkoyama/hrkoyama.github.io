---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Small quantum models and saved-reference cards\". Linked methods: Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; MP2 perturbation theory; Configuration interaction / CI; Self-consistent field iteration / SCF; Schrodinger eigenproblems; Pseudopotentials and PAW; Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Configuration interaction / CI; Self-consistent field iteration / SCF; MP2 perturbation theory; Pseudopotentials and PAW. Scope of linked resources: Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately. Linked equations: Two-state electronic-angle/nuclear BO and CP-type model; Stationary electronic Schrödinger equation; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Three-wave nonlocal kernel and mean Fermi occupations; Two-state electronic-angle/nuclear BO and CP-type model; Unrestricted HF in a minimal two-electron model; Three-wave nonlocal kernel and mean Fermi occupations; This execution’s formulation and conditions; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Scope of linked resources: Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Linked code: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; Hydrogenic formulas and immutable finite-basis helium reference cards; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; Immutable periodic-helium energy and force reference audit; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface — code and validation status. Scope of linked resources: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath. Linked figures: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; A two-state BO / CP-type model with a short nuclear thermostat coupling; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Helium ground state: closed-shell HF and exchange-only LDA; Hydrogenic radial eigenproblems; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-quantum-small",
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
      "en": "Small quantum models and saved-reference cards",
      "ja": "小さな量子模型と保存参照カード"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-quantum-small. See the original record for evidence and limitations."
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
        "id": "validation-quantum-small",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-helium-ground-state",
                "name": {
                  "en": "Helium ground state: closed-shell HF and exchange-only LDA — code and validation status",
                  "ja": "He基底状態：閉殻HF・交換のみLDA：コード・検証状況"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-h2-rhf",
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大：コード・検証状況"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-periodic-he-forces",
                "name": {
                  "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface — code and validation status",
                  "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続：コード・検証状況"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "two-state-bo-cp-model",
                "id": "two-state-bo-cp-model",
                "name": {
                  "en": "Two-state electronic-angle/nuclear BO and CP-type model",
                  "ja": "2準位電子角と核のBO/CP型模型"
                },
                "note": {
                  "en": "Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units.",
                  "ja": "長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。 無次元の核座標と規格化した1電子角。3固定刻み、2架空質量、1固定seedのOU熱浴です。 自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#two-state-bo-cp-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#two-state-bo-cp-model-ja"
                }
              },
              {
                "context_problem_id": "quantum-box-ho",
                "id": "stationary-schrodinger",
                "name": {
                  "en": "Stationary electronic Schrödinger equation",
                  "ja": "電子の定常Schrödinger方程式"
                },
                "note": {
                  "en": "Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions.",
                  "ja": "固定核・非相対論の電子固有値問題。核間反発は電子Hamiltonianの外に加える。従来の水素型動径例を保持し、追加は1次元の箱/HOと3AO以下の2電子FCIに限定する。一般多電子系の直接解法や連続空間の厳密分子解の検証ではない。 原子単位、ゼロDirichlet端点、一様内点格子。箱[0,1]とHO[-L,L]です。 1次元模型の原子単位でℏ=m=1、HOはω=1。箱[0,1]とHOの有限区間[-L,L]はいずれも同次Dirichlet。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#stationary-schrodinger-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#stationary-schrodinger-ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "stationary-schrodinger",
                "name": {
                  "en": "Stationary electronic Schrödinger equation",
                  "ja": "電子の定常Schrödinger方程式"
                },
                "note": {
                  "en": "Fixed-nuclei nonrelativistic electronic eigenproblems; add nuclear repulsion separately. Preserve the existing hydrogenic radial examples. Additional examples are restricted to one-dimensional box/HO and two-electron FCI in at most3AOs, not general many-electron direct solvers or continuum-exact molecules. Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree.",
                  "ja": "固定核・非相対論の電子固有値問題。核間反発は電子Hamiltonianの外に加える。従来の水素型動径例を保持し、追加は1次元の箱/HOと3AO以下の2電子FCIに限定する。一般多電子系の直接解法や連続空間の厳密分子解の検証ではない。 H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#stationary-schrodinger-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#stationary-schrodinger-ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "hartree-fock-model",
                "name": {
                  "en": "Closed-shell Hartree–Fock equations",
                  "ja": "閉殻Hartree–Fock方程式"
                },
                "note": {
                  "en": "Closed-shell occupied-orbital RHF equations include nonlocal exchange. Preserve existing He local-reduction and H2RHF examples. New calculations cover only fixed minimal two-electron H2/H3+ models; UHF equations have their own mapped model. No general multicenter molecules, global open-shell stability, complete-basis or general correlated-method guarantee. Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree.",
                  "ja": "閉殻RHFの占有空間軌道の式で、非局所交換を含む。既存のHe局所還元とH2のRHF例を保持する。追加は固定H2/H3+の最小2電子模型で、UHF式は別の対応模型に明示する。一般多中心分子、開殻の大域安定性、完全基底や一般相関法の保証ではない。 H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hartree-fock-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hartree-fock-model-ja"
                }
              },
              {
                "context_problem_id": "finite-projector-fermi",
                "id": "finite-projector-fermi-model",
                "name": {
                  "en": "Three-wave nonlocal kernel and mean Fermi occupations",
                  "ja": "3平面波・非局所核と平均Fermi占有"
                },
                "note": {
                  "en": "Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation. Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping.",
                  "ja": "自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。 G=-1,0,1、k=±0.25、等重み、T=.05、電子数1.5の自作線形模型です。 無次元のG=-1,0,1、p=G+k、k=±.25、重み各.5、T=.05、平均電子数N=1.5、スピン係数2。実在格子定数や金属へ換算しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-projector-fermi-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-projector-fermi-model-ja"
                }
              },
              {
                "id": "two-state-bo-cp-model",
                "name": {
                  "en": "Two-state electronic-angle/nuclear BO and CP-type model",
                  "ja": "2準位電子角と核のBO/CP型模型"
                },
                "note": {
                  "en": "Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
                  "ja": "長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#two-state-bo-cp-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#two-state-bo-cp-model-ja"
                }
              },
              {
                "id": "unrestricted-hartree-fock-model",
                "name": {
                  "en": "Unrestricted HF in a minimal two-electron model",
                  "ja": "最小2電子模型のスピン非制限HF"
                },
                "note": {
                  "en": "Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested.",
                  "ja": "2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#unrestricted-hartree-fock-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#unrestricted-hartree-fock-model-ja"
                }
              },
              {
                "id": "finite-projector-fermi-model",
                "name": {
                  "en": "Three-wave nonlocal kernel and mean Fermi occupations",
                  "ja": "3平面波・非局所核と平均Fermi占有"
                },
                "note": {
                  "en": "Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
                  "ja": "自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-projector-fermi-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-projector-fermi-model-ja"
                }
              },
              {
                "id": "formulation-two-state-bo-cp-ou",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately.",
                  "ja": "解析BO力とCP型作用の式をVerlet/BAOABで積分し、核熱と架空電子運動エネルギーを分けます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en#two-state-bo-cp-ou-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja#two-state-bo-cp-ou-ja-algorithm"
                }
              },
              {
                "id": "formulation-atomic-reference-cards",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Audit existing formulas and three stored energy rows; distinguish radial from volume density and orbital from total energy.",
                  "ja": "pとn、軌道固有値と全エネルギーを区別し、既存の式と3保存行を照合します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=en#atomic-reference-cards-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja#atomic-reference-cards-ja-algorithm"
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
                "id": "formulation-quantum-box-ho",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use centered differences and eight full NumPy eigensolves, saving824 native pairs before selecting24 low pairs.",
                  "ja": "NumPyで8回全対角化し、native824固有対を保存して低24対を表示します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=en#quantum-box-ho-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=ja#quantum-box-ho-ja-algorithm"
                }
              },
              {
                "id": "formulation-h2-rhf-uhf-fci",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Run fixed SCF and diagonalize the4x4 two-electron Hamiltonian using the unchanged explicit H STO-3G contraction.",
                  "ja": "固定SCFでRHFと対称性を破ったUHFを求め、4x4二電子Hamiltonianを対角化します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=en#h2-rhf-uhf-fci-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja#h2-rhf-uhf-fci-ja-algorithm"
                }
              },
              {
                "id": "formulation-h3plus-mp2-fci",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Canonicalize RHF, evaluate the two-electron MP2 correction and9x9 FCI, and render the saved occupied-orbital density slice.",
                  "ja": "正準RHFから2電子MP2と9x9 FCIを求め、保存軌道から密度の2D断面を描画します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=en#h3plus-mp2-fci-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja#h3plus-mp2-fci-ja-algorithm"
                }
              },
              {
                "id": "formulation-periodic-he-reference-cards",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Audit arithmetic of saved energy differences, analytic forces and Gaussian/PW comparisons under the original bounds.",
                  "ja": "保存エネルギー差分・解析力・Gaussian/PW比較の算術を再照合します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=en#periodic-he-reference-cards-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja#periodic-he-reference-cards-ja-algorithm"
                }
              },
              {
                "id": "formulation-periodic-projector-occupations",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Solve3x3 Hermitian blocks, determine fixed-N Fermi occupations and differentiate Helmholtz free energy including entropy.",
                  "ja": "rank1核のHermitian行列を解き、固定NのFermi占有と自由エネルギーの力を計算します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=en#periodic-projector-occupations-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja#periodic-projector-occupations-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "two-state-bo-cp-model",
                "image": {
                  "caption": {
                    "en": "Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
                    "ja": "電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。 長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
                  },
                  "height": 640,
                  "sha256": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png",
                  "width": 1600
                },
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=ja"
                }
              },
              {
                "id": "quantum-box-ho",
                "image": {
                  "caption": {
                    "en": "Compare low stationary eigenpairs of a1D box and harmonic oscillator, with finite-domain and mesh sensitivity. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors.",
                    "ja": "1次元の箱と量子調和振動子で、低3固有対と有限領域・格子の影響を比較します。 8回の全固有対計算で824組をraw保存、規格化等の資格判定は選択24組です。節の閾値と位相は診断、HO0.003は固定例の達成目標で証明済み上界ではありません。有限壁と格子感度を相殺から独立に保証しません。"
                  },
                  "height": 640,
                  "sha256": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png",
                  "width": 1600
                },
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=ja"
                }
              },
              {
                "id": "h3plus-minimal",
                "image": {
                  "caption": {
                    "en": "Demonstrate RHF, MP2 and finite-basis FCI for a tiny fixed three-center H3+ molecule. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
                    "ja": "固定三角形H3+の3中心小分子で、RHF/MP2/有限基底FCIを示します。 独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
                  },
                  "height": 640,
                  "sha256": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png",
                  "width": 1600
                },
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=ja"
                }
              },
              {
                "id": "finite-projector-fermi",
                "image": {
                  "caption": {
                    "en": "Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
                    "ja": "3平面波の小周期模型で、非局所projectorと有限温度占有・力を示します。 自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。"
                  },
                  "height": 640,
                  "sha256": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png",
                  "width": 1600
                },
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=ja"
                }
              },
              {
                "id": "two-state-bo-cp-ou",
                "image": {
                  "caption": {
                    "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling: saved validation figure for this execution.",
                    "ja": "2準位模型のBO/CP型連成と短い核熱浴：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png",
                  "width": 1600
                },
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "two-state-bo-cp-model",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png"
                }
              },
              {
                "id": "atomic-reference-cards",
                "image": {
                  "caption": {
                    "en": "Hydrogenic formulas and immutable finite-basis helium reference cards: saved validation figure for this execution.",
                    "ja": "H/Heの式・密度・固定参照カード：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "c3174a47c54a214446573187e936170f1bb4f1500e2d6beeb8e1e0332718d577",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png",
                  "width": 1600
                },
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "helium-ground-state",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png"
                }
              },
              {
                "id": "quantum-box-ho",
                "image": {
                  "caption": {
                    "en": "Small 1D box and quantum harmonic-oscillator eigenpairs: saved validation figure for this execution.",
                    "ja": "1次元箱型井戸・量子調和振動子：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png",
                  "width": 1600
                },
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "quantum-box-ho",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png"
                }
              },
              {
                "id": "h2-rhf-uhf-fci",
                "image": {
                  "caption": {
                    "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI: saved validation figure for this execution.",
                    "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "39903417b2c3c3c1e763fa687cb35c08f53f781951ec34e29ad25ecb32baee77",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png",
                  "width": 1600
                },
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "h2-rhf",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png"
                }
              },
              {
                "id": "h3plus-mp2-fci",
                "image": {
                  "caption": {
                    "en": "A tiny three-center H3+ RHF / MP2 / FCI example: saved validation figure for this execution.",
                    "ja": "3中心H3+の小RHF/MP2/FCI模型：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png",
                  "width": 1600
                },
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "h3plus-minimal",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png"
                }
              },
              {
                "id": "periodic-he-reference-cards",
                "image": {
                  "caption": {
                    "en": "Immutable periodic-helium energy and force reference audit: saved validation figure for this execution.",
                    "ja": "保存周期Heエネルギー・力の参照台帳：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "15482a6b83ba4d281aa350cc39ad621273694fe0126489b1992f606caa1e51c6",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png",
                  "width": 1600
                },
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "periodic-he-forces",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png"
                }
              },
              {
                "id": "periodic-projector-occupations",
                "image": {
                  "caption": {
                    "en": "A three-wave periodic projector and Fermi-occupation model: saved validation figure for this execution.",
                    "ja": "3平面波の非局所projectorと有限温度占有：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png",
                  "width": 1600
                },
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "finite-projector-fermi",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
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
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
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
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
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
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "id": "periodic-he-forces",
                "image": {
                  "caption": {
                    "en": "Asymmetric-He₂ analytic forces versus energy finite differences and DFTK reference. Force k-point, basis, FFT and SCF refinement, plus a local BOMD interface check.",
                    "ja": "非対称He₂の解析力をエネルギー有限差分とDFTK参照で比較。力のk点・基底・FFT・SCF収束とBOMDの局所接続確認。"
                  },
                  "height": 518,
                  "sha256": "ea952ee104c44d0b229c56751d9c147629d58f661ebb95c2821e6b895b24e4fb",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/results/preview.png",
                  "width": 1680
                },
                "name": {
                  "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
                  "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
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
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "two-state-bo-cp-model",
                "id": "born-oppenheimer-md",
                "name": {
                  "en": "Born–Oppenheimer molecular dynamics / BOMD",
                  "ja": "Born–Oppenheimer分子動力学（BOMD）"
                },
                "note": {
                  "en": "Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately.",
                  "ja": "解析BO力とCP型作用の式をVerlet/BAOABで積分し、核熱と架空電子運動エネルギーを分けます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=ja"
                }
              },
              {
                "context_problem_id": "two-state-bo-cp-model",
                "id": "car-parrinello-md",
                "name": {
                  "en": "Car–Parrinello molecular dynamics / CPMD",
                  "ja": "カー–パリネロ法（CPMD）"
                },
                "note": {
                  "en": "Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately.",
                  "ja": "解析BO力とCP型作用の式をVerlet/BAOABで積分し、核熱と架空電子運動エネルギーを分けます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=ja"
                }
              },
              {
                "context_problem_id": "two-state-bo-cp-model",
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "note": {
                  "en": "Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately.",
                  "ja": "解析BO力とCP型作用の式をVerlet/BAOABで積分し、核熱と架空電子運動エネルギーを分けます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "context_problem_id": "two-state-bo-cp-model",
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "note": {
                  "en": "Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately.",
                  "ja": "解析BO力とCP型作用の式をVerlet/BAOABで積分し、核熱と架空電子運動エネルギーを分けます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "context_problem_id": "quantum-box-ho",
                "id": "schrodinger",
                "name": {
                  "en": "Schrodinger eigenproblems",
                  "ja": "Schrödinger固有値問題"
                },
                "note": {
                  "en": "Use centered differences and eight full NumPy eigensolves, saving824 native pairs before selecting24 low pairs.",
                  "ja": "NumPyで8回全対角化し、native824固有対を保存して低24対を表示します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "hartree-fock",
                "name": {
                  "en": "Hartree–Fock",
                  "ja": "Hartree–Fock法"
                },
                "note": {
                  "en": "Canonicalize RHF, evaluate the two-electron MP2 correction and9x9 FCI, and render the saved occupied-orbital density slice.",
                  "ja": "正準RHFから2電子MP2と9x9 FCIを求め、保存軌道から密度の2D断面を描画します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "mp2",
                "name": {
                  "en": "MP2 perturbation theory",
                  "ja": "MP2摂動論"
                },
                "note": {
                  "en": "Canonicalize RHF, evaluate the two-electron MP2 correction and9x9 FCI, and render the saved occupied-orbital density slice.",
                  "ja": "正準RHFから2電子MP2と9x9 FCIを求め、保存軌道から密度の2D断面を描画します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "configuration-interaction",
                "name": {
                  "en": "Configuration interaction / CI",
                  "ja": "配置間相互作用（CI）"
                },
                "note": {
                  "en": "Canonicalize RHF, evaluate the two-electron MP2 correction and9x9 FCI, and render the saved occupied-orbital density slice.",
                  "ja": "正準RHFから2電子MP2と9x9 FCIを求め、保存軌道から密度の2D断面を描画します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "scf",
                "name": {
                  "en": "Self-consistent field iteration / SCF",
                  "ja": "自己無撞着場反復（SCF）"
                },
                "note": {
                  "en": "Canonicalize RHF, evaluate the two-electron MP2 correction and9x9 FCI, and render the saved occupied-orbital density slice.",
                  "ja": "正準RHFから2電子MP2と9x9 FCIを求め、保存軌道から密度の2D断面を描画します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/scf/?lang=ja"
                }
              },
              {
                "context_problem_id": "finite-projector-fermi",
                "id": "schrodinger",
                "name": {
                  "en": "Schrodinger eigenproblems",
                  "ja": "Schrödinger固有値問題"
                },
                "note": {
                  "en": "Solve3x3 Hermitian blocks, determine fixed-N Fermi occupations and differentiate Helmholtz free energy including entropy.",
                  "ja": "rank1核のHermitian行列を解き、固定NのFermi占有と自由エネルギーの力を計算します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/schrodinger/?lang=ja"
                }
              },
              {
                "context_problem_id": "finite-projector-fermi",
                "id": "pseudopotentials",
                "name": {
                  "en": "Pseudopotentials and PAW",
                  "ja": "擬ポテンシャル・PAW"
                },
                "note": {
                  "en": "Solve3x3 Hermitian blocks, determine fixed-N Fermi occupations and differentiate Helmholtz free energy including entropy.",
                  "ja": "rank1核のHermitian行列を解き、固定NのFermi占有と自由エネルギーの力を計算します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja"
                }
              },
              {
                "id": "born-oppenheimer-md",
                "name": {
                  "en": "Born–Oppenheimer molecular dynamics / BOMD",
                  "ja": "Born–Oppenheimer分子動力学（BOMD）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/born-oppenheimer-md/?lang=ja"
                }
              },
              {
                "id": "car-parrinello-md",
                "name": {
                  "en": "Car–Parrinello molecular dynamics / CPMD",
                  "ja": "カー–パリネロ法（CPMD）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=ja"
                }
              },
              {
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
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
                "id": "configuration-interaction",
                "name": {
                  "en": "Configuration interaction / CI",
                  "ja": "配置間相互作用（CI）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/configuration-interaction/?lang=ja"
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
                "id": "mp2",
                "name": {
                  "en": "MP2 perturbation theory",
                  "ja": "MP2摂動論"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mp2/?lang=ja"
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
                "id": "problem-two-state-bo-cp-model",
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling — references and comparison conditions",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴：参照・比較条件"
                },
                "note": {
                  "en": "Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance.",
                  "ja": "解析勾配、4096/8192段の固定RK4感度、拡張エネルギーとOU条件付き分散を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "two-state-bo-cp-model",
                "id": "two-state-bo-cp-ou",
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Semi-analytic reference Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
                  "ja": "半解析解 無次元の核座標と規格化した1電子角。3固定刻み、2架空質量、1固定seedのOU熱浴です。 自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。 長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-two-state-bo-cp-ou-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-two-state-bo-cp-ou-ja"
                }
              },
              {
                "id": "problem-quantum-box-ho",
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs — references and comparison conditions",
                  "ja": "1次元箱型井戸・量子調和振動子：参照・比較条件"
                },
                "note": {
                  "en": "Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately.",
                  "ja": "Decimal箱スペクトル、連続解、native規格化・直交性・残差・parityを照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "quantum-box-ho",
                "id": "quantum-box-ho",
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "note": {
                  "en": "Analytic reference Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors.",
                  "ja": "解析解 原子単位、ゼロDirichlet端点、一様内点格子。箱[0,1]とHO[-L,L]です。 1次元模型の原子単位でℏ=m=1、HOはω=1。箱[0,1]とHOの有限区間[-L,L]はいずれも同次Dirichlet。 8回の全固有対計算で824組をraw保存、規格化等の資格判定は選択24組です。節の閾値と位相は診断、HO0.003は固定例の達成目標で証明済み上界ではありません。有限壁と格子感度を相殺から独立に保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-quantum-box-ho-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-quantum-box-ho-ja"
                }
              },
              {
                "id": "problem-h3plus-minimal",
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example — references and comparison conditions",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型：参照・比較条件"
                },
                "note": {
                  "en": "Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering.",
                  "ja": "独立fermion組立、MP2行列要素の摂動式、電子数・SCF残差・FCI変分性を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "h3plus-minimal",
                "id": "h3plus-mp2-fci",
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "note": {
                  "en": "Finite-grid numerical reference Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
                  "ja": "有限格子の数値参照 H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。 独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h3plus-mp2-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h3plus-mp2-fci-ja"
                }
              },
              {
                "id": "problem-finite-projector-fermi",
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model — references and comparison conditions",
                  "ja": "3平面波の非局所projectorと有限温度占有：参照・比較条件"
                },
                "note": {
                  "en": "Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences.",
                  "ja": "独立3次式固有値、Hermiticity・電子数・entropy・解析力と自由エネルギー差分を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "finite-projector-fermi",
                "id": "periodic-projector-occupations",
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "note": {
                  "en": "Semi-analytic reference Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
                  "ja": "半解析解 G=-1,0,1、k=±0.25、等重み、T=.05、電子数1.5の自作線形模型です。 無次元のG=-1,0,1、p=G+k、k=±.25、重み各.5、T=.05、平均電子数N=1.5、スピン係数2。実在格子定数や金属へ換算しません。 自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-projector-occupations-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-projector-occupations-ja"
                }
              },
              {
                "id": "two-state-bo-cp-ou",
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Semi-analytic reference Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units.",
                  "ja": "半解析解 無次元の核座標と規格化した1電子角。3固定刻み、2架空質量、1固定seedのOU熱浴です。 自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-two-state-bo-cp-ou-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-two-state-bo-cp-ou-ja"
                }
              },
              {
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows.",
                  "ja": "有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              },
              {
                "id": "quantum-box-ho",
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "note": {
                  "en": "Analytic reference Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions.",
                  "ja": "解析解 原子単位、ゼロDirichlet端点、一様内点格子。箱[0,1]とHO[-L,L]です。 1次元模型の原子単位でℏ=m=1、HOはω=1。箱[0,1]とHOの有限区間[-L,L]はいずれも同次Dirichlet。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-quantum-box-ho-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-quantum-box-ho-ja"
                }
              },
              {
                "id": "h2-rhf-uhf-fci",
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "note": {
                  "en": "Semi-analytic reference Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function.",
                  "ja": "半解析解 H-H距離1.4/3.0bohr、2電子、HごとにSTO-3G縮約s軌道を1個用います。 核間距離1.4/3.0bohr、全エネルギーhartree。各Hに同じ明示3primitiveのs型収縮を1つ置く2AO/2電子の固定部分空間。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h2-rhf-uhf-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h2-rhf-uhf-fci-ja"
                }
              },
              {
                "id": "h3plus-mp2-fci",
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "note": {
                  "en": "Finite-grid numerical reference Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree.",
                  "ja": "有限格子の数値参照 H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h3plus-mp2-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h3plus-mp2-fci-ja"
                }
              },
              {
                "id": "periodic-he-reference-cards",
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "Finite-grid numerical reference Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr.",
                  "ja": "有限格子の数値参照 人工2He・4電子・5bohrセル、局所のみのGTH、固定LDA_X+VWNとコード版です。 人工He2、4電子、5bohrセル。保存した幾何・局所GTH版・LDA_X+VWN/Libxc・PySCF/DFTK版をsaved-data/periodic-he-reference.jsonに固定。エネルギーhartree、力hartree/bohr。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-he-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
                }
              },
              {
                "id": "periodic-projector-occupations",
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "note": {
                  "en": "Semi-analytic reference Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping.",
                  "ja": "半解析解 G=-1,0,1、k=±0.25、等重み、T=.05、電子数1.5の自作線形模型です。 無次元のG=-1,0,1、p=G+k、k=±.25、重み各.5、T=.05、平均電子数N=1.5、スピン係数2。実在格子定数や金属へ換算しません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-projector-occupations-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-projector-occupations-ja"
                }
              },
              {
                "id": "validation-two-state-bo-cp-ou",
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling — references and checks",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴：参照・検証"
                },
                "note": {
                  "en": "Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance.",
                  "ja": "解析勾配、4096/8192段の固定RK4感度、拡張エネルギーとOU条件付き分散を照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en#two-state-bo-cp-ou-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja#two-state-bo-cp-ou-ja-validation"
                }
              },
              {
                "context_execution_id": "two-state-bo-cp-ou",
                "id": "two-state-bo-cp-ou",
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Semi-analytic reference Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
                  "ja": "半解析解 無次元の核座標と規格化した1電子角。3固定刻み、2架空質量、1固定seedのOU熱浴です。 自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。 長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-two-state-bo-cp-ou-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-two-state-bo-cp-ou-ja"
                }
              },
              {
                "id": "validation-atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards — references and checks",
                  "ja": "H/Heの式・密度・固定参照カード：参照・検証"
                },
                "note": {
                  "en": "Each of three saved rows uses40 uncontracted functions. Check exact values and electron counts without rerunning SCF or independent references.",
                  "ja": "選択3行は各40基底関数です。保存値・電子数・出典を照合し、新SCFは実行しません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=en#atomic-reference-cards-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja#atomic-reference-cards-ja-validation"
                }
              },
              {
                "context_execution_id": "atomic-reference-cards",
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
                "id": "validation-quantum-box-ho",
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs — references and checks",
                  "ja": "1次元箱型井戸・量子調和振動子：参照・検証"
                },
                "note": {
                  "en": "Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately.",
                  "ja": "Decimal箱スペクトル、連続解、native規格化・直交性・残差・parityを照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=en#quantum-box-ho-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=ja#quantum-box-ho-ja-validation"
                }
              },
              {
                "context_execution_id": "quantum-box-ho",
                "id": "quantum-box-ho",
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "note": {
                  "en": "Analytic reference Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors.",
                  "ja": "解析解 原子単位、ゼロDirichlet端点、一様内点格子。箱[0,1]とHO[-L,L]です。 1次元模型の原子単位でℏ=m=1、HOはω=1。箱[0,1]とHOの有限区間[-L,L]はいずれも同次Dirichlet。 8回の全固有対計算で824組をraw保存、規格化等の資格判定は選択24組です。節の閾値と位相は診断、HO0.003は固定例の達成目標で証明済み上界ではありません。有限壁と格子感度を相殺から独立に保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-quantum-box-ho-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-quantum-box-ho-ja"
                }
              },
              {
                "id": "validation-h2-rhf-uhf-fci",
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI — references and checks",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何：参照・検証"
                },
                "note": {
                  "en": "Check two saved PySCF RHF energies, an analytic paired g/u variational polynomial, the even2x2 FCI block and independent fermion assembly.",
                  "ja": "保存PySCF RHF2値、独立g/u変分多項式・FCI閉形式・fermion組立と照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=en#h2-rhf-uhf-fci-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja#h2-rhf-uhf-fci-ja-validation"
                }
              },
              {
                "context_execution_id": "h2-rhf-uhf-fci",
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
                "id": "validation-h3plus-mp2-fci",
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example — references and checks",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型：参照・検証"
                },
                "note": {
                  "en": "Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering.",
                  "ja": "独立fermion組立、MP2行列要素の摂動式、電子数・SCF残差・FCI変分性を確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=en#h3plus-mp2-fci-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja#h3plus-mp2-fci-ja-validation"
                }
              },
              {
                "context_execution_id": "h3plus-mp2-fci",
                "id": "h3plus-mp2-fci",
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "note": {
                  "en": "Finite-grid numerical reference Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
                  "ja": "有限格子の数値参照 H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。 独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h3plus-mp2-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h3plus-mp2-fci-ja"
                }
              },
              {
                "id": "validation-periodic-he-reference-cards",
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit — references and checks",
                  "ja": "保存周期Heエネルギー・力の参照台帳：参照・検証"
                },
                "note": {
                  "en": "Run zero electronic calculations. Preserve cell, units, local-only GTH, XC, electron counts and engine-version provenance; identify shared Libxc formulas.",
                  "ja": "元の数値・基準・履歴を保持し、単位・電子数・幾何・共有Libxcの独立性限界を明記します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=en#periodic-he-reference-cards-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja#periodic-he-reference-cards-ja-validation"
                }
              },
              {
                "context_execution_id": "periodic-he-reference-cards",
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
                "id": "validation-periodic-projector-occupations",
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model — references and checks",
                  "ja": "3平面波の非局所projectorと有限温度占有：参照・検証"
                },
                "note": {
                  "en": "Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences.",
                  "ja": "独立3次式固有値、Hermiticity・電子数・entropy・解析力と自由エネルギー差分を照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=en#periodic-projector-occupations-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja#periodic-projector-occupations-ja-validation"
                }
              },
              {
                "context_execution_id": "periodic-projector-occupations",
                "id": "periodic-projector-occupations",
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "note": {
                  "en": "Semi-analytic reference Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
                  "ja": "半解析解 G=-1,0,1、k=±0.25、等重み、T=.05、電子数1.5の自作線形模型です。 無次元のG=-1,0,1、p=G+k、k=±.25、重み各.5、T=.05、平均電子数N=1.5、スピン係数2。実在格子定数や金属へ換算しません。 自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-projector-occupations-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-projector-occupations-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-helium-ground-state",
                "name": {
                  "en": "Helium ground state: closed-shell HF and exchange-only LDA — references and comparison conditions",
                  "ja": "He基底状態：閉殻HF・交換のみLDA：参照・比較条件"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Check independent closed-shell HF/exchange-only LDA references, SCF residuals, electron number and mesh refinement. Approximate-functional solutions are not labeled exact many-body helium solutions.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 閉殻HF・交換のみLDAの独立参照、SCF残差・電子数・格子収束を確認します。近似汎関数の解を厳密なHe多体解とは呼びません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "context_problem_id": "helium-ground-state",
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。 参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-hydrogenic-atoms",
                "name": {
                  "en": "Hydrogenic radial eigenproblems — references and comparison conditions",
                  "ja": "水素型原子の動径固有値問題：参照・比較条件"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Compare with analytic hydrogenic eigenenergies/orbitals and separate finite-radius truncation from mesh error using existing fixed inputs and stored results. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 水素型原子の解析的な固有エネルギー・軌道と比較し、有限半径打切りと格子誤差を分けます。既存の固定入力・保存結果を参照します。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "context_problem_id": "hydrogenic-atoms",
                "id": "hydrogenic-coulomb-reference",
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement",
                  "ja": "水素型原子：解析解と格子収束"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Analytic reference Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 解析解 非相対論・無限質量の点核。核電荷Z=1,2。縮約動径軌道を一様格子の2次中心差分で離散化。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hydrogenic-coulomb-reference-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hydrogenic-coulomb-reference-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "context_problem_id": "hydrogenic-atoms",
                "id": "atomic-reference-cards",
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Finite-grid numerical reference Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 有限格子の数値参照 Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。 参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-atomic-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-h2-rhf",
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement — references and comparison conditions",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大：参照・比較条件"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Use independent RHF references and SCF/s-type-basis checks for a small fixed H₂ model. Agreement in finite-basis RHF is not agreement with a fully correlated exact molecular solution.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 小さな固定H₂モデルの独立RHF参照とSCF・s型基底の検査を使います。有限基底RHFの一致は完全な電子相関を含む厳密分子解の一致ではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "context_problem_id": "h2-rhf",
                "id": "h2-rhf-uhf-fci",
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Semi-analytic reference Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 半解析解 H-H距離1.4/3.0bohr、2電子、HごとにSTO-3G縮約s軌道を1個用います。 核間距離1.4/3.0bohr、全エネルギーhartree。各Hに同じ明示3primitiveのs型収縮を1つ置く2AO/2電子の固定部分空間。 2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-h2-rhf-uhf-fci-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-h2-rhf-uhf-fci-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-periodic-he-forces",
                "name": {
                  "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface — references and comparison conditions",
                  "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続：参照・比較条件"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Distinguish energy finite differences versus analytic forces, independent DFTK references and stored convergence checks for fixed He₂ configurations. This certifies no long-time first-principles MD accuracy.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 固定He₂配置のエネルギー有限差分と解析力、独立DFTK参照と保存された収束検査を区別します。長時間の第一原理MD精度を認定するものではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "context_problem_id": "periodic-he-forces",
                "id": "periodic-he-reference-cards",
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Finite-grid numerical reference Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 有限格子の数値参照 人工2He・4電子・5bohrセル、局所のみのGTH、固定LDA_X+VWNとコード版です。 人工He2、4電子、5bohrセル。保存した幾何・局所GTH版・LDA_X+VWN/Libxc・PySCF/DFTK版をsaved-data/periodic-he-reference.jsonに固定。エネルギーhartree、力hartree/bohr。 既存の6力成分・エネルギー差分・Gaussian/PW比較の保存値照合です。電子計算の追加0回。新しい基底/k/カットオフ走査、一般物質、金属、長時間MDへ拡張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-he-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "id": "problem-periodic-he-dft",
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF — references and comparison conditions",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF：参照・比較条件"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Use stored independent DFTK, SCF, basis and k-point checks for a fixed small periodic He cell, limited to the pseudopotential and exchange-only LDA model.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 固定した小周期Heセルの独立DFTK参照・SCF・基底・k点の保存検査を使います。擬ポテンシャルと交換のみLDAのモデル範囲に限定します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-quantum-small",
                "context_problem_id": "periodic-he-dft",
                "id": "periodic-he-reference-cards",
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "note": {
                  "en": "Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified. Finite-grid numerical reference Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
                  "ja": "固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。 有限格子の数値参照 人工2He・4電子・5bohrセル、局所のみのGTH、固定LDA_X+VWNとコード版です。 人工He2、4電子、5bohrセル。保存した幾何・局所GTH版・LDA_X+VWN/Libxc・PySCF/DFTK版をsaved-data/periodic-he-reference.jsonに固定。エネルギーhartree、力hartree/bohr。 既存の6力成分・エネルギー差分・Gaussian/PW比較の保存値照合です。電子計算の追加0回。新しい基底/k/カットオフ走査、一般物質、金属、長時間MDへ拡張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-periodic-he-reference-cards-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
                }
              }
            ]
          },
          "id": "validation-quantum-small",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Fixed two-state dynamics,1D eigenpairs,minimal molecules and a3-wave model plus saved H/He and periodic-He audits. Broad expensive tails remain unverified.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 固定2準位連成・1D固有対・最小分子・3波模型と、H/He・周期Heの保存参照監査です。重い一般範囲は残します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-quantum-small/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-quantum-small/"
        },
        "title": {
          "en": "Small quantum models and saved-reference cards",
          "ja": "小さな量子模型と保存参照カード"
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
        "pointer": "/chapters/validation-quantum-small",
        "record_sha256": "449f9ecf02897b4c8be6e3eab3e7796c19f4205e41478dc38948e11c1d443855",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-quantum-small/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-quantum-small/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Small quantum models and saved-reference cards\". Linked methods: Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; MP2 perturbation theory; Configuration interaction / CI; Self-consistent field iteration / SCF; Schrodinger eigenproblems; Pseudopotentials and PAW; Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Configuration interaction / CI; Self-consistent field iteration / SCF; MP2 perturbation theory; Pseudopotentials and PAW. Scope of linked resources: Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately. Linked equations: Two-state electronic-angle/nuclear BO and CP-type model; Stationary electronic Schrödinger equation; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Three-wave nonlocal kernel and mean Fermi occupations; Two-state electronic-angle/nuclear BO and CP-type model; Unrestricted HF in a minimal two-electron model; Three-wave nonlocal kernel and mean Fermi occupations; This execution’s formulation and conditions; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Scope of linked resources: Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Linked code: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; Hydrogenic formulas and immutable finite-basis helium reference cards; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; Immutable periodic-helium energy and force reference audit; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface — code and validation status. Scope of linked resources: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath. Linked figures: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; A two-state BO / CP-type model with a short nuclear thermostat coupling; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Helium ground state: closed-shell HF and exchange-only LDA; Hydrogenic radial eigenproblems; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Small quantum models and saved-reference cards",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-quantum-small"
    },
    "coverage": "Resource metadata for chapter validation-quantum-small. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_quantum_small.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-quantum-small-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Small quantum models and saved-reference cards\". Linked methods: Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; MP2 perturbation theory; Configuration interaction / CI; Self-consistent field iteration / SCF; Schrodinger eigenproblems; Pseudopotentials and PAW; Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Configuration interaction / CI; Self-consistent field iteration / SCF; MP2 perturbation theory; Pseudopotentials and PAW. Scope of linked resources: Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately. Linked equations: Two-state electronic-angle/nuclear BO and CP-type model; Stationary electronic Schrödinger equation; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Three-wave nonlocal kernel and mean Fermi occupations; Two-state electronic-angle/nuclear BO and CP-type model; Unrestricted HF in a minimal two-electron model; Three-wave nonlocal kernel and mean Fermi occupations; This execution’s formulation and conditions; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Scope of linked resources: Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Linked code: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; Hydrogenic formulas and immutable finite-basis helium reference cards; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; Immutable periodic-helium energy and force reference audit; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface — code and validation status. Scope of linked resources: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath. Linked figures: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; A two-state BO / CP-type model with a short nuclear thermostat coupling; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Helium ground state: closed-shell HF and exchange-only LDA; Hydrogenic radial eigenproblems; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-quantum-small",
          "小さな量子模型と保存参照カード",
          "Small quantum models and saved-reference cards",
          "nma-chapter-validation-quantum-small"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Small quantum models and saved-reference cards",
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
  "id": "nma-chapter-validation-quantum-small",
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
    "validation-quantum-small",
    "小さな量子模型と保存参照カード",
    "Small quantum models and saved-reference cards",
    "nma-chapter-validation-quantum-small"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Small quantum models and saved-reference cards",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-quantum-small",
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

# Small quantum models and saved-reference cards

NaN metadata entry for the chapter "Small quantum models and saved-reference cards". Linked methods: Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; MP2 perturbation theory; Configuration interaction / CI; Self-consistent field iteration / SCF; Schrodinger eigenproblems; Pseudopotentials and PAW; Born–Oppenheimer molecular dynamics / BOMD; Car–Parrinello molecular dynamics / CPMD; Langevin thermostat; Velocity Verlet / particle leapfrog; Schrodinger eigenproblems; Hartree–Fock; Kohn–Sham density functional theory / DFT; Configuration interaction / CI; Self-consistent field iteration / SCF; MP2 perturbation theory; Pseudopotentials and PAW. Scope of linked resources: Use analytic BO forces and the declared CP-type action with Verlet/BAOAB; record nuclear heat and fictitious electronic kinetic energy separately. Linked equations: Two-state electronic-angle/nuclear BO and CP-type model; Stationary electronic Schrödinger equation; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Three-wave nonlocal kernel and mean Fermi occupations; Two-state electronic-angle/nuclear BO and CP-type model; Unrestricted HF in a minimal two-electron model; Three-wave nonlocal kernel and mean Fermi occupations; This execution’s formulation and conditions; This execution’s formulation and conditions; Stationary electronic Schrödinger equation; Closed-shell Hartree–Fock equations; Local Kohn–Sham DFT; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Scope of linked resources: Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Linked code: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; Hydrogenic formulas and immutable finite-basis helium reference cards; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; Immutable periodic-helium energy and force reference audit; Helium ground state: closed-shell HF and exchange-only LDA — code and validation status; H₂ molecular RHF: independent reference, SCF and s-basis refinement — code and validation status; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface — code and validation status. Scope of linked resources: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath. Linked figures: A two-state BO / CP-type model with a short nuclear thermostat coupling; Small 1D box and quantum harmonic-oscillator eigenpairs; A tiny three-center H3+ RHF / MP2 / FCI example; A three-wave periodic projector and Fermi-occupation model; A two-state BO / CP-type model with a short nuclear thermostat coupling; Hydrogenic formulas and immutable finite-basis helium reference cards; Small 1D box and quantum harmonic-oscillator eigenpairs; Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI; A tiny three-center H3+ RHF / MP2 / FCI example; Immutable periodic-helium energy and force reference audit; A three-wave periodic projector and Fermi-occupation model; Helium ground state: closed-shell HF and exchange-only LDA; Hydrogenic radial eigenproblems; H₂ molecular RHF: independent reference, SCF and s-basis refinement; Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface; Periodic-He KS-LDA: Gamma, k meshes, basis and SCF. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-quantum-small
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-quantum-small
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

小さな量子模型と保存参照カード



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
