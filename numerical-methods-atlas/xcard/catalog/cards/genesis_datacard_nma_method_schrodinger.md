---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Study fixed-nucleus quantum eigenproblems. The released example solves isolated hydrogenic radial equations by second-order differences and compares eigenvalues and orbitals with analytic solutions. Not a general many-electron, time-dependent, molecular, periodic or relativistic solver; nuclear motion and spin–orbit effects are absent. Small discrete eigenpair residuals do not remove grid/domain error, and finite-difference eigenvalues are not guaranteed variational upper bounds to continuum energies.",
      "ja": "固定核の量子固有値問題を扱う。公開例は孤立水素型原子の動径方程式を2次差分で解き、解析的固有値・軌道と比較する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "schrodinger",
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
      "en": "Schrodinger eigenproblems",
      "ja": "Schrödinger固有値問題"
    },
    "original_metadata_description": {
      "en": "Study fixed-nucleus quantum eigenproblems. The released example solves isolated hydrogenic radial equations by second-order differences and compares eigenvalues and orbitals with analytic solutions.",
      "ja": "固定核の量子固有値問題を扱う。公開例は孤立水素型原子の動径方程式を2次差分で解き、解析的固有値・軌道と比較する。"
    },
    "records": [
      {
        "aliases": [
          "シュレーディンガー",
          "Schrödinger equation",
          "electronic Hamiltonian"
        ],
        "assumptions": [
          "One electron in the Coulomb potential -Z/r of an isolated, infinite-mass point nucleus; nonrelativistic and field-free.",
          "Separate angular momentum l and solve for the reduced radial orbital u(r), normalized by integral |u|^2 dr=1.",
          "Released inputs use Z=1,2 and (n,l)=(1,0),(2,0),(2,1),(3,2); these cases do not cover arbitrary many-electron states.",
          "A uniform interior radial grid and a real symmetric tridiagonal second-order kinetic operator are used."
        ],
        "assumptions_ja": [
          "孤立・無限質量の点核によるCoulomb場−Z/r中の1電子。非相対論・外場なし。",
          "角運動量lを分離し、∫|u|²dr=1で規格化した縮約動径軌道u(r)を解く。",
          "公開入力はZ=1,2および(n,l)=(1,0),(2,0),(2,1),(3,2)。任意の多電子状態を検証したものではない。",
          "一様な内部動径格子と、2次の運動エネルギー差分による実対称三重対角行列を用いる。"
        ],
        "boundary_conditions": "u(0)=u(r_max)=0. Released hydrogenic refinement inputs use r_max=60 bohr; a separate Z=1 1s study uses r_max=4,8,16,32 bohr. Origin and infinity are approximated by regularity and finite-box Dirichlet conditions.",
        "boundary_conditions_ja": "u(0)=u(r_max)=0。公開する水素型の格子検査はr_max=60 bohr。Z=1の1sは別途r_max=4,8,16,32 bohrを比較。原点の正則性と無限遠の減衰を有限箱のDirichlet条件で近似する。",
        "caution": {
          "en": "Nuclear dynamics, relativity, spin–orbit coupling and external fields are outside this representative Hamiltonian. A small eigenpair residual does not establish domain or basis convergence.",
          "ja": "核運動、相対論、スピン軌道相互作用、外場はこの代表式に含めません。固有値の残差が小さくても、領域・基底の誤差は残ります。"
        },
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "atomic-reference-cards",
            "quantum-box-ho",
            "periodic-projector-occupations"
          ],
          "edition": "2026-11-25",
          "group": "quantum-small"
        },
        "example_scope": {
          "en": "Uniform radial-grid tests of isolated hydrogenic 1s, 2s, 2p and 3d states; not a direct general many-electron Schrödinger solver.",
          "ja": "孤立水素型原子の1s・2s・2p・3dを一様動径格子で検証。多電子Schrödinger方程式全体の直接解法ではありません。"
        },
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "schrodinger",
        "limitations": {
          "en": "Not a general many-electron, time-dependent, molecular, periodic or relativistic solver; nuclear motion and spin–orbit effects are absent. Small discrete eigenpair residuals do not remove grid/domain error, and finite-difference eigenvalues are not guaranteed variational upper bounds to continuum energies.",
          "ja": "一般の多電子Schrödinger方程式の直接解法、時間発展、分子、周期系、相対論・核運動・スピン軌道相互作用は未実装。小さい離散固有値残差だけでは格子・領域誤差は除けず、有限差分の固有値は連続問題の変分上界とは限らない。"
        },
        "metadata_review": {
          "level": "method-specific primary-source and released-code inspection; saved 2026-11-21 results read; no new numerical run",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "A many-electron interacting wavefunction or molecular energy is required.",
              "Scattering/continuum states, time evolution or strong relativistic effects are required."
            ],
            "ja": [
              "電子間相互作用を含む多体波動関数や分子のエネルギーが必要。",
              "散乱・連続状態、時間発展、強い相対論効果を扱う。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected hydrogenic/eigenstate and the released charges/state list.",
                "ja": "hydrogenic・eigenstateと公開Z・状態一覧を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Checked interior grid, endpoint u=0 and separate domain study.",
                "ja": "端点を除く格子と両端のu=0、独立した箱幅検査を確認。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Distinguished the radial one-electron solver from general many-body equations.",
                "ja": "1電子動径法と一般の多体方程式を区別。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Checked atomic-unit kinetic/Coulomb terms and u normalization.",
                "ja": "運動エネルギー−½∂²と−Z/rの原子単位系、uの規格化を確認。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Find bound-state energies and normalized orbitals of an isolated one-electron Coulomb system.",
            "ja": "孤立した1電子Coulomb系の束縛エネルギーと規格化軌道を求める。"
          },
          "use_when": {
            "en": [
              "Separate grid error, domain error and eigenpair residuals on analytically solvable bound states.",
              "Inspect normalization, orthogonality and charge scaling for the released Z and (n,l) cases."
            ],
            "ja": [
              "解析解を持つ束縛状態で格子誤差・領域誤差・固有値残差を分けて学ぶ。",
              "公開入力に含まれるZ・(n,l)で規格化、直交性、Zによるエネルギーのスケーリングを調べる。"
            ]
          },
          "variant": {
            "en": "Angular-momentum-separated reduced radial equation, second-order central differences and a tridiagonal eigensolver, referenced to E_n=-Z^2/(2n^2) and analytic orbitals.",
            "ja": "角運動量を分離した縮約動径方程式。2次中心差分を三重対角固有値解法で解き、E_n=−Z²/(2n²)と解析軌道を参照する。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "hydrogenic, eigenstate, kinetic, radial_grid",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/atomic_radial.py"
              },
              {
                "kind": "tests",
                "label": "test_hydrogenic_refinement_and_normalization; test_coulomb_charge_scaling_and_orthogonality; test_finite_domain_is_separate_from_grid_error; test_tridiagonal_solver_against_independent_dense_diagonalization",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/test_atomic_radial.py"
              },
              {
                "kind": "input",
                "label": "hydrogenic charges/states, grid and domain studies",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json"
              },
              {
                "kind": "saved-output",
                "label": "hydrogenic.refinement; hydrogenic.domain_refinement; checks.hydrogenic_*",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/results.json"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "No new run or harmonic-oscillator implementation.",
                "No full-equation audit of the original paper or accuracy check for unreleased quantum numbers/high Z."
              ],
              "ja": [
                "新しい計算や調和振動子の実装は行っていない。",
                "原論文本文の全式、および未公開の量子数・高Zへの適用精度は点検していない。"
              ]
            },
            "summary": {
              "en": "This inspection reads the released implementation, tests and saved results; it does not rerun the calculation. Inspected hydrogenic/eigenstate, tests for analytic solutions, refinement, normalization, domain effects and independent dense diagonalization, and saved hydrogenic results.",
              "ja": "既存公開版の実装・検査・保存結果を読んだ点検であり、この点検では再実行していません。hydrogenic・eigenstate、解析解・格子次数・規格化・領域・独立な密行列との比較を行う検査、および保存済みhydrogenic結果を確認。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Schrodinger eigenproblems",
          "ja": "Schrödinger固有値問題"
        },
        "next_deliverable": {
          "en": "Maintain fixed inputs, saved references and release integrity for the existing small examples; rerun a few representative cases when needed. Large basis/k-point sweeps, expensive independent-reference regeneration and long BOMD/CPMD trajectories are considered separately only on explicit need.",
          "ja": "既存の小規模例の固定入力・保存済み参照・配布物の整合を維持し、必要時に少数の代表ケースを再実行する。大規模な基底・k点走査、重い独立参照の再生成、長時間BOMD／CPMDは、必要性が指定された場合だけ別途検討する。"
        },
        "origin": "curated-quantum-reading",
        "quantum_examples": [
          "hydrogenic-atoms"
        ],
        "reading": {
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#schrodinger",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#schrodinger"
        },
        "references": [
          {
            "bibliography_id": "schrodinger1926",
            "id": "schrodinger1926",
            "kind": "primary-research",
            "label": "Schrödinger, E. (1926). Quantisierung als Eigenwertproblem.",
            "role": "original-method",
            "scope": "Original eigenproblem paper; publisher metadata checked, not the source of the released finite-difference discretization.",
            "supports": {
              "en": "Original eigenproblem paper; publisher metadata checked, not the source of the released finite-difference discretization.",
              "ja": "量子固有値問題の原論文。今回の確認は出版社の書誌情報までで、差分実装の出典ではない。"
            },
            "url": "https://doi.org/10.1002/andp.19263840404",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "metadata",
              "locator": "Publisher bibliographic record; full paper not read",
              "url": "https://onlinelibrary.wiley.com/doi/10.1002/andp.19263840404"
            }
          },
          {
            "bibliography_id": "roothaan1951",
            "id": "roothaan1951",
            "kind": "primary-research",
            "label": "Roothaan, C. C. J. (1951). New Developments in Molecular Orbital Theory.",
            "role": "context",
            "scope": "Context for molecular orbital basis expansions; not the adopted one-electron radial finite-difference method.",
            "supports": {
              "en": "Context for molecular orbital basis expansions; not the adopted one-electron radial finite-difference method.",
              "ja": "分子軌道の基底展開との比較用。公開する1電子動径差分法として採用した文献ではない。"
            },
            "url": "https://doi.org/10.1103/RevModPhys.23.69",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "metadata",
              "locator": "Publisher bibliographic record; abstract/full paper not available in retrieved view",
              "url": "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.23.69"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Study fixed-nucleus quantum eigenproblems. The released example solves isolated hydrogenic radial equations by second-order differences and compares eigenvalues and orbitals with analytic solutions.",
          "ja": "固定核の量子固有値問題を扱う。公開例は孤立水素型原子の動径方程式を2次差分で解き、解析的固有値・軌道と比較する。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "No new SCF, external-reference regeneration, complete-basis or correlated-exact helium claim.",
                "ja": "有限基底HFや交換のみLDAを相関込みの厳密Heとは呼びません。独立参照の再生成は0回です。"
              },
              {
                "en": "No separate certified finite-wall/mesh decomposition for HO; raw nodal count is a diagnostic. HO0.003 is the fixed-input study target, not a proved finite-h bound.",
                "ja": "HOの壁誤差と格子誤差の個別保証はありません。節の近零点・tailは診断、0.003は精度目標です。"
              },
              {
                "en": "The authored rank-one kernel is not an element-fitted norm-conserving pseudopotential. No self-consistent Hartree/XC, real metal, general material or long-time MD success.",
                "ja": "元素に合わせたノルム保存擬ポテンシャルではありません。実金属、自己無撞着Hartree/XC、一般材料や長時間MDは未検証です。"
              }
            ],
            "release": {
              "case_ids": [
                "atomic-reference-cards",
                "quantum-box-ho",
                "periodic-projector-occupations"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: Hydrogenic formulas and immutable finite-basis helium reference cards, Small 1D box and quantum harmonic-oscillator eigenpairs, A three-wave periodic projector and Fermi-occupation model. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：H/Heの式・密度・固定参照カード、1次元箱型井戸・量子調和振動子、3平面波の非局所projectorと有限温度占有。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [],
        "units": "Atomic units (hbar=m_e=e=4 pi epsilon_0=1): r in bohr, energies/effective potentials in hartree, and normalized reduced orbitals u in bohr^(-1/2).",
        "units_ja": "原子単位系（ℏ=mₑ=e=4πε₀=1）。rはbohr、エネルギー・有効ポテンシャルはhartree、規格化した縮約軌道uはbohr⁻¹ᐟ²。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/94",
        "record_sha256": "7a671a380e658617cfe1ee190edbdefeb88f0811d44aa4e08f33145252229af3",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#schrodinger",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#schrodinger"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Study fixed-nucleus quantum eigenproblems. The released example solves isolated hydrogenic radial equations by second-order differences and compares eigenvalues and orbitals with analytic solutions. Not a general many-electron, time-dependent, molecular, periodic or relativistic solver; nuclear motion and spin–orbit effects are absent. Small discrete eigenpair residuals do not remove grid/domain error, and finite-difference eigenvalues are not guaranteed variational upper bounds to continuum energies.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Schrodinger eigenproblems",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-schrodinger"
    },
    "coverage": "Resource metadata for method schrodinger. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_schrodinger.md",
        "id": {
          "type": "local",
          "value": "nma-method-schrodinger-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Study fixed-nucleus quantum eigenproblems. The released example solves isolated hydrogenic radial equations by second-order differences and compares eigenvalues and orbitals with analytic solutions. Not a general many-electron, time-dependent, molecular, periodic or relativistic solver; nuclear motion and spin–orbit effects are absent. Small discrete eigenpair residuals do not remove grid/domain error, and finite-difference eigenvalues are not guaranteed variational upper bounds to continuum energies.",
        "keywords": [
          "method",
          "schrodinger",
          "Schrödinger固有値問題",
          "Schrodinger eigenproblems",
          "シュレーディンガー",
          "Schrödinger equation",
          "electronic Hamiltonian",
          "nma-method-schrodinger"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Schrodinger eigenproblems",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-schrodinger",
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
    "method",
    "schrodinger",
    "Schrödinger固有値問題",
    "Schrodinger eigenproblems",
    "シュレーディンガー",
    "Schrödinger equation",
    "electronic Hamiltonian",
    "nma-method-schrodinger"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Schrodinger eigenproblems",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-schrodinger",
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

# Schrodinger eigenproblems

Metadata record describing an atlas method resource. Study fixed-nucleus quantum eigenproblems. The released example solves isolated hydrogenic radial equations by second-order differences and compares eigenvalues and orbitals with analytic solutions. Not a general many-electron, time-dependent, molecular, periodic or relativistic solver; nuclear motion and spin–orbit effects are absent. Small discrete eigenpair residuals do not remove grid/domain error, and finite-difference eigenvalues are not guaranteed variational upper bounds to continuum energies.

## Identity and scope

- Card ID: nma-method-schrodinger
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/94
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Schrödinger固有値問題

固定核の量子固有値問題を扱う。公開例は孤立水素型原子の動径方程式を2次差分で解き、解析的固有値・軌道と比較する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
