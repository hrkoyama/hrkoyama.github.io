---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Distinguish functional ingredients and model error. Isolated He uses Dirac exchange only; the fixed periodic-He example uses LDA_X plus VWN5 correlation. GGA, meta-GGA and hybrids remain reading only. Atomic/molecular example scope: No correlation, spin polarization, density gradients, kinetic-energy-density ingredients or nonlocal exchange. PBE, SCAN and hybrid methods are not implemented or validated here. Agreement with an independent implementation of the same functional or grid convergence does not establish model accuracy, eliminate self-interaction error or guarantee experimental agreement. Distinguish Dirac's historical Thomas-atom approximation from this KS orbital solver. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
      "ja": "交換相関近似の入力依存性とモデル誤差を区別する。孤立He例はDirac交換のみ、固定周期He例はLDA_X＋VWN5相関。GGA・meta-GGA・hybridは解説のみ。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "xc-functionals",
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
      "en": "LDA, GGA and hybrid functionals",
      "ja": "LDA・GGA・hybrid汎関数"
    },
    "original_metadata_description": {
      "en": "Distinguish functional ingredients and model error. Isolated He uses Dirac exchange only; the fixed periodic-He example uses LDA_X plus VWN5 correlation. GGA, meta-GGA and hybrids remain reading only.",
      "ja": "交換相関近似の入力依存性とモデル誤差を区別する。孤立He例はDirac交換のみ、固定周期He例はLDA_X＋VWN5相関。GGA・meta-GGA・hybridは解説のみ。"
    },
    "records": [
      {
        "aliases": [
          "LDA",
          "GGA",
          "meta-GGA",
          "hybrid",
          "PBE",
          "PBE0",
          "SCAN",
          "B3LYP",
          "交換相関汎関数"
        ],
        "assumptions": [
          "Atomic/molecular examples: Use the total spin-unpolarized positive number density n=n_up+n_down, with n_up=n_down=n/2; in the radial example n=p/(4 pi r^2).",
          "Atomic/molecular examples: The implemented exchange is E_x=-(3/4)(3/pi)^(1/3) integral n^(4/3) d^3r and v_x=delta E_x/delta n=-(3n/pi)^(1/3), hence E_x=(3/4) integral p v_x dr.",
          "Atomic/molecular examples: Set E_c=v_c=0 explicitly. This is not LDA plus a correlation parameterization and not Slater X-alpha with an unspecified coefficient.",
          "Atomic/molecular examples: The public execution uses spherical closed-shell He 1s² and independently compares the same exchange-only choice against PySCF with xc='LDA_X,'.",
          "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals."
        ],
        "assumptions_ja": [
          "原子・分子の実行例：両スピンを合計した正の電子数密度n=n_up+n_downを用い、n_up=n_down=n/2のスピン非偏極を仮定。動径例ではn=p/(4πr²)。",
          "原子・分子の実行例：実装はE_x=−(3/4)(3/π)¹ᐟ³∫n⁴ᐟ³d³r、v_x=δE_x/δn=−(3n/π)¹ᐟ³で、E_x=(3/4)∫p v_x dr。",
          "原子・分子の実行例：E_c=v_c=0を明示する。相関のパラメータ化を追加したLDAでも、係数不明のSlater Xαでもない。",
          "原子・分子の実行例：公開実行は球対称・閉殻He 1s²。独立参照もxc='LDA_X,'と指定し、同じ交換のみ近似を比較する。",
          "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        ],
        "boundary_conditions": "Atomic/molecular examples: The local exchange functional itself has no spatial boundary condition. The density/orbital problem supplies the isolated helium box and normalization. Gradient, nonlocal-exchange or periodic-functional boundaries are outside this implementation. Periodic He: three-dimensional Bloch boundaries in the fixed one-atom simple-cubic cell.",
        "boundary_conditions_ja": "原子・分子の実行例：局所交換汎関数自体には空間境界条件はない。密度・軌道の問題が孤立Heの箱と規格化を与える。勾配項・非局所交換・周期系の境界処理は実装対象外。 周期He：固定1原子単純立方セルの3次元Bloch境界。",
        "caution": {
          "en": "Basis, grid and SCF convergence do not remove functional error. Assess self-interaction, charge transfer, strong correlation and dispersion for the chosen system and approximation.",
          "ja": "基底・格子・SCFが収束しても汎関数の近似誤差は消えません。自己相互作用、電荷移動、強相関、分散の扱いは対象と近似に応じて評価します。"
        },
        "code_modules": [],
        "example_scope": {
          "en": "Only spin-unpolarized Dirac exchange energy and its functional derivative are verified; LDA correlation, GGA, meta-GGA and hybrids remain reading-only.",
          "ja": "スピン非偏極Dirac交換のエネルギーと汎関数微分のみを検証。LDA相関、GGA、meta-GGA、hybridは解説のみ。"
        },
        "force_examples": [
          "periodic-he-forces"
        ],
        "force_scope": {
          "en": "Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.",
          "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
        },
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "xc-functionals",
        "limitations": {
          "en": "Atomic/molecular example scope: No correlation, spin polarization, density gradients, kinetic-energy-density ingredients or nonlocal exchange. PBE, SCAN and hybrid methods are not implemented or validated here. Agreement with an independent implementation of the same functional or grid convergence does not establish model accuracy, eliminate self-interaction error or guarantee experimental agreement. Distinguish Dirac's historical Thomas-atom approximation from this KS orbital solver. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
          "ja": "原子・分子の実行例の範囲：相関、スピン分極、密度勾配、運動エネルギー密度、非局所交換を含まない。PBE・SCAN・hybridを実装・検証したという意味ではない。同一汎関数の独立実装との一致や格子収束は、交換相関モデルの精度・自己相互作用誤差・実験への一致を保証しない。Dirac原論文のThomas原子近似と本例のKS軌道解法を区別する。 周期He側では別のPySCFドライバーがVWN5相関と周期k点積分を扱う。"
        },
        "metadata_review": {
          "level": "method-specific primary-source and released-code inspection; saved 2026-11-21 results read; no new numerical run",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Requiring correlation, spin polarization, GGA, meta-GGA or hybrid results.",
              "Using helium LDA_X agreement as a general functional or molecular/solid accuracy guarantee."
            ],
            "ja": [
              "相関を含む汎関数、スピン分極、GGA・meta-GGA・hybridの結果が必要。",
              "HeのLDA_X参照一致を、汎関数全般や分子・固体への精度保証に使う。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Checked n=p/(4 pi r^2), exchange coefficient, E_c=0 and reference LDA_X settings.",
                "ja": "lda_exchangeのn=p/(4πr²)、交換係数、E_c=0と参照のLDA_X指定を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "The local functional evaluates a supplied density; the helium orbital problem supplies boundaries.",
                "ja": "局所汎関数は密度を評価するだけで、空間境界はHeの軌道問題が供給。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Distinguished adopted LDA_X from literature-only GGA/meta-GGA/hybrid coverage.",
                "ja": "採用したLDA_Xと文献上のGGA/meta-GGA/hybridを区別。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Distinguished n/p and used one convention for the functional derivative and total energy.",
                "ja": "nとpを区別し、汎関数微分と全エネルギーに同じ規約を適用。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Specify approximate exchange-correlation energy and obtain a consistent effective potential in electronic-structure calculations.",
            "ja": "電子状態計算で不足する交換相関エネルギーを指定し、対応する有効ポテンシャルを整合して求める。"
          },
          "use_when": {
            "en": [
              "Study consistency between energy and its functional derivative under one density/spin convention.",
              "Compare independent implementations of the same exchange-only model and separate numerical from model errors."
            ],
            "ja": [
              "同じ密度・スピン規約でエネルギーと汎関数微分の整合を学ぶ。",
              "交換のみという同一条件で独立実装と照合し、数値誤差とモデル誤差を分ける。"
            ]
          },
          "variant": {
            "en": "Spin-unpolarized Dirac exchange only (LDA_X), E_c=0; radial integration through p=4 pi r^2 n returns consistent E_x and v_x.",
            "ja": "スピン非偏極Dirac交換のみ（LDA_X）。E_c=0、p=4πr²nを介した動径積分でE_xとv_xを同時に返す。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "lda_exchange; helium Ec=0 accounting",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/atomic_radial.py"
              },
              {
                "kind": "tests",
                "label": "test_lda_exchange_is_functional_derivative_of_the_same_energy",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/test_atomic_radial.py"
              },
              {
                "kind": "independent-reference",
                "label": "calculate: explicit exchange-only LDA_X, specification",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/reference_pyscf.py"
              },
              {
                "kind": "saved-reference",
                "label": "Stored functional and independent radial-density/energy reference",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/reference-pyscf.json"
              },
              {
                "kind": "saved-output",
                "label": "helium.independent_comparison for lda_x",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/results.json"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "No new run or implementation validation of correlation, GGA, meta-GGA, hybrids or spin polarization.",
                "Dirac's official PDF was read in selected relevant passages, not audited equation by equation or through every historical coefficient."
              ],
              "ja": [
                "新規再実行、相関・GGA・meta-GGA・hybrid・スピン分極の実装検証はない。",
                "Dirac公式PDFは関連箇所の本文を読んだ範囲であり、原論文の全導出や係数の全式照合をしたわけではない。"
              ]
            },
            "summary": {
              "en": "This inspection reads the released implementation, tests and saved results; it does not rerun the calculation. Inspected lda_exchange, a perturbation test of the same energy's functional derivative, saved independent LDA_X comparisons and explicit reference-functional settings. New library-backed periodic-He validation is recorded separately.",
              "ja": "既存公開版の実装・検査・保存結果を読んだ点検であり、この点検では再実行していません。lda_exchange、同一エネルギーの汎関数微分を摂動で調べる検査、保存済みLDA_X独立比較と明示的な参照汎関数指定を確認。 周期Heの新しいライブラリ実行検証は別記録に掲載。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "LDA, GGA and hybrid functionals",
          "ja": "LDA・GGA・hybrid汎関数"
        },
        "next_deliverable": {
          "en": "Maintain fixed inputs, saved references and release integrity for the existing small examples; rerun a few representative cases when needed. Large basis/k-point sweeps, expensive independent-reference regeneration and long BOMD/CPMD trajectories are considered separately only on explicit need.",
          "ja": "既存の小規模例の固定入力・保存済み参照・配布物の整合を維持し、必要時に少数の代表ケースを再実行する。大規模な基底・k点走査、重い独立参照の再生成、長時間BOMD／CPMDは、必要性が指定された場合だけ別途検討する。"
        },
        "origin": "curated-quantum-reading",
        "periodic_examples": [
          "periodic-he-dft"
        ],
        "periodic_scope": {
          "en": "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals.",
          "ja": "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        },
        "quantum_examples": [
          "helium-ground-state"
        ],
        "reading": {
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#xc-functionals",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#xc-functionals"
        },
        "references": [
          {
            "bibliography_id": "dirac1930",
            "id": "dirac1930",
            "kind": "primary-research",
            "label": "Dirac, P. A. M. (1930). Note on Exchange Phenomena in the Thomas Atom.",
            "role": "adopted-variant",
            "scope": "Historical origin of the adopted local exchange; modern atomic-unit coefficients are checked separately in code and reference settings.",
            "supports": {
              "en": "Historical origin of the adopted local exchange; modern atomic-unit coefficients are checked separately in code and reference settings.",
              "ja": "採用する局所交換の歴史的原型。現代原子単位系の係数は公開コードと独立参照の指定を別途確認。"
            },
            "url": "https://doi.org/10.1017/S0305004100016108",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Selected text on pp. 381–385: Coulomb versus exchange operators around (12)–(13), energy accounting, and local phase-space reduction through (18)–(20); not an equation-by-equation derivation audit",
              "url": "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6C5FF7297CD96F49A8B8E9E3EA50E412/S0305004100016108a.pdf/note_on_exchange_phenomena_in_the_thomas_atom.pdf"
            }
          },
          {
            "bibliography_id": "perdew1996",
            "id": "perdew1996",
            "kind": "primary-research",
            "label": "Perdew, J. P. and Burke, K. and Ernzerhof, M. (1996). Generalized Gradient Approximation Made Simple.",
            "role": "context",
            "scope": "Primary context for GGA; PBE is not adopted by the released example.",
            "supports": {
              "en": "Primary context for GGA; PBE is not adopted by the released example.",
              "ja": "GGAとの比較用の一次文献。公開例にはPBEを採用していない。"
            },
            "url": "https://doi.org/10.1103/PhysRevLett.77.3865",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher Abstract and bibliographic record; full paper and erratum not read",
              "url": "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.3865"
            }
          },
          {
            "bibliography_id": "sun2015",
            "id": "sun2015",
            "kind": "primary-research",
            "label": "Sun, J. and Ruzsinszky, A. and Perdew, J. P. (2015). Strongly Constrained and Appropriately Normed Semilocal Density Functional.",
            "role": "context",
            "scope": "Primary context for meta-GGA; SCAN is not adopted by the released example.",
            "supports": {
              "en": "Primary context for meta-GGA; SCAN is not adopted by the released example.",
              "ja": "meta-GGAとの比較用の一次文献。公開例にはSCANを採用していない。"
            },
            "url": "https://doi.org/10.1103/PhysRevLett.115.036402",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher Abstract and bibliographic record; functional derivation and constraint proofs not read",
              "url": "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.115.036402"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Distinguish functional ingredients and model error. Isolated He uses Dirac exchange only; the fixed periodic-He example uses LDA_X plus VWN5 correlation. GGA, meta-GGA and hybrids remain reading only.",
          "ja": "交換相関近似の入力依存性とモデル誤差を区別する。孤立He例はDirac交換のみ、固定周期He例はLDA_X＋VWN5相関。GGA・meta-GGA・hybridは解説のみ。"
        },
        "test_files": [],
        "units": "Atomic/molecular examples: Atomic units: total number density n in bohr^(-3), radial p in bohr^(-1), local v_x in hartree, and integrated E_x in hartree. The energy functional and its derivative use the same density and spin convention. Periodic He: bohr, inverse bohr and hartree per neutral primitive cell; reciprocal-lattice fractional k coordinates.",
        "units_ja": "原子・分子の実行例：原子単位系。全電子数密度nはbohr⁻³、動径密度pはbohr⁻¹、局所v_xと積分したE_xはhartree。エネルギー汎関数とその微分で密度・スピンの規約をそろえる。 周期He：bohr・逆bohr・中性基本セル当たりhartree、逆格子での分率k座標。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/101",
        "record_sha256": "4e962c5bea08752f4a6b4ae644173b0803997d982ee116358a7fe1b1d03e806f",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#xc-functionals",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#xc-functionals"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Distinguish functional ingredients and model error. Isolated He uses Dirac exchange only; the fixed periodic-He example uses LDA_X plus VWN5 correlation. GGA, meta-GGA and hybrids remain reading only. Atomic/molecular example scope: No correlation, spin polarization, density gradients, kinetic-energy-density ingredients or nonlocal exchange. PBE, SCAN and hybrid methods are not implemented or validated here. Agreement with an independent implementation of the same functional or grid convergence does not establish model accuracy, eliminate self-interaction error or guarantee experimental agreement. Distinguish Dirac's historical Thomas-atom approximation from this KS orbital solver. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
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
      "title": "LDA, GGA and hybrid functionals",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-xc-functionals"
    },
    "coverage": "Resource metadata for method xc-functionals. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_xc_functionals.md",
        "id": {
          "type": "local",
          "value": "nma-method-xc-functionals-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Distinguish functional ingredients and model error. Isolated He uses Dirac exchange only; the fixed periodic-He example uses LDA_X plus VWN5 correlation. GGA, meta-GGA and hybrids remain reading only. Atomic/molecular example scope: No correlation, spin polarization, density gradients, kinetic-energy-density ingredients or nonlocal exchange. PBE, SCAN and hybrid methods are not implemented or validated here. Agreement with an independent implementation of the same functional or grid convergence does not establish model accuracy, eliminate self-interaction error or guarantee experimental agreement. Distinguish Dirac's historical Thomas-atom approximation from this KS orbital solver. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
        "keywords": [
          "method",
          "xc-functionals",
          "LDA・GGA・hybrid汎関数",
          "LDA, GGA and hybrid functionals",
          "LDA",
          "GGA",
          "meta-GGA",
          "hybrid",
          "PBE",
          "PBE0",
          "SCAN",
          "B3LYP",
          "交換相関汎関数",
          "nma-method-xc-functionals"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "LDA, GGA and hybrid functionals",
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
  "id": "nma-method-xc-functionals",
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
    "xc-functionals",
    "LDA・GGA・hybrid汎関数",
    "LDA, GGA and hybrid functionals",
    "LDA",
    "GGA",
    "meta-GGA",
    "hybrid",
    "PBE",
    "PBE0",
    "SCAN",
    "B3LYP",
    "交換相関汎関数",
    "nma-method-xc-functionals"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "LDA, GGA and hybrid functionals",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-xc-functionals",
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

# LDA, GGA and hybrid functionals

Metadata record describing an atlas method resource. Distinguish functional ingredients and model error. Isolated He uses Dirac exchange only; the fixed periodic-He example uses LDA_X plus VWN5 correlation. GGA, meta-GGA and hybrids remain reading only. Atomic/molecular example scope: No correlation, spin polarization, density gradients, kinetic-energy-density ingredients or nonlocal exchange. PBE, SCAN and hybrid methods are not implemented or validated here. Agreement with an independent implementation of the same functional or grid convergence does not establish model accuracy, eliminate self-interaction error or guarantee experimental agreement. Distinguish Dirac's historical Thomas-atom approximation from this KS orbital solver. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.

## Identity and scope

- Card ID: nma-method-xc-functionals
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/101
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

LDA・GGA・hybrid汎関数

交換相関近似の入力依存性とモデル誤差を区別する。孤立He例はDirac交換のみ、固定周期He例はLDA_X＋VWN5相関。GGA・meta-GGA・hybridは解説のみ。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
