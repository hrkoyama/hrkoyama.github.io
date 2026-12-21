---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Solve self-consistently for electron density using noninteracting orbitals and an exchange-correlation functional. The isolated-He example uses Dirac exchange only; the fixed periodic-He PySCF workflow adds VWN5 correlation. Atomic/molecular example scope: Separate exact-functional theory from the adopted Dirac exchange-only approximation. LDA correlation, GGA, meta-GGA, hybrids, spin polarization, molecules, periodic bands and excitations are not implemented. Grid convergence or agreement with an independent implementation of the same model does not establish functional accuracy. KS eigenvalues are not generally excitation energies. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
      "ja": "非相互作用軌道と交換相関汎関数で電子密度を自己無撞着に求める。孤立HeはDirac交換のみ、固定周期HeはPySCFによるLDA交換＋VWN5相関の限定例を公開。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "kohn-sham-dft",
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
      "en": "Kohn–Sham density functional theory / DFT",
      "ja": "Kohn–Sham密度汎関数法"
    },
    "original_metadata_description": {
      "en": "Solve self-consistently for electron density using noninteracting orbitals and an exchange-correlation functional. The isolated-He example uses Dirac exchange only; the fixed periodic-He PySCF workflow adds VWN5 correlation.",
      "ja": "非相互作用軌道と交換相関汎関数で電子密度を自己無撞着に求める。孤立HeはDirac交換のみ、固定周期HeはPySCFによるLDA交換＋VWN5相関の限定例を公開。"
    },
    "records": [
      {
        "aliases": [
          "DFT",
          "密度汎関数法",
          "密度汎関数理論",
          "コーン・シャム",
          "density functional theory"
        ],
        "assumptions": [
          "Atomic/molecular examples: Ground-state nonrelativistic isolated He with Z=2 and one doubly occupied spherical 1s Kohn–Sham orbital.",
          "Atomic/molecular examples: p=2|u|^2=4 pi r^2 n and integral p dr=2, with n the total positive electron-number density of both spins.",
          "Atomic/molecular examples: The adopted approximation is E_x[n]=-(3/4)(3/pi)^(1/3) integral n^(4/3) d^3r, v_x=-(3n/pi)^(1/3), and E_c=v_c=0.",
          "Atomic/molecular examples: The effective field is -2/r+v_H+v_x; second-order radial differences and simple density mixing solve this restricted model.",
          "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals."
        ],
        "assumptions_ja": [
          "原子・分子の実行例：基底状態・非相対論・孤立He、Z=2。同じ球対称1s Kohn–Sham空間軌道を2電子が占有する。",
          "原子・分子の実行例：p=2|u|²=4πr²n、∫p dr=2。nは両スピンを合わせた正の電子数密度。",
          "原子・分子の実行例：採用近似はE_x[n]=−(3/4)(3/π)¹ᐟ³∫n⁴ᐟ³d³r、v_x=−(3n/π)¹ᐟ³、E_c=v_c=0。",
          "原子・分子の実行例：有効場−2/r+v_H+v_xを、動径2次差分と単純密度混合で解く限定モデル。",
          "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        ],
        "boundary_conditions": "Atomic/molecular examples: Helium reduced orbital: u(0)=u(r_max)=0, baseline r_max=16 bohr with a separate 4/8/12/16-bohr domain study. The Hartree field is finite at the origin and joins N/r outside the density; it is not fixed to zero at r_max. Periodic He: three-dimensional Bloch boundaries in the fixed one-atom simple-cubic cell.",
        "boundary_conditions_ja": "原子・分子の実行例：He縮約軌道にu(0)=u(r_max)=0（基本r_max=16 bohr、別途4/8/12/16 bohrの領域検査）。Hartree場は原点で有限、密度の外ではN/rへ接続し、r_maxで0には固定しません。 周期He：固定1原子単純立方セルの3次元Bloch境界。",
        "caution": {
          "en": "Distinguish exact-functional theory from calculations with approximate functionals. KS eigenvalues are not generally excitation energies; ground-state DFT alone does not guarantee excited-state accuracy.",
          "ja": "正確な汎関数の理論と、近似汎関数による実計算を分けます。KS固有値を一般に励起エネルギーと同一視せず、基底状態DFTだけで励起状態まで保証しません。"
        },
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "atomic-reference-cards",
            "periodic-he-reference-cards"
          ],
          "edition": "2026-11-25",
          "group": "quantum-small"
        },
        "example_scope": {
          "en": "Spin-unpolarized exchange-only Dirac LDA for spherical helium; correlation, GGA, hybrids, molecules, periodic systems and excitations are not implemented.",
          "ja": "球対称Heのスピン非偏極・交換のみDirac LDA。相関・GGA・hybrid・分子・周期系・励起は未実装。"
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
        "id": "kohn-sham-dft",
        "limitations": {
          "en": "Atomic/molecular example scope: Separate exact-functional theory from the adopted Dirac exchange-only approximation. LDA correlation, GGA, meta-GGA, hybrids, spin polarization, molecules, periodic bands and excitations are not implemented. Grid convergence or agreement with an independent implementation of the same model does not establish functional accuracy. KS eigenvalues are not generally excitation energies. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
          "ja": "原子・分子の実行例の範囲：厳密汎関数の理論とDirac交換のみという近似を区別する。LDA相関、GGA、meta-GGA、hybrid、スピン分極、分子、周期バンド計算、励起は未実装。格子収束や独立な同一モデルとの一致は汎関数の物理精度を保証しない。KS固有値を一般の励起エネルギーと同一視しない。 周期He側では別のPySCFドライバーがVWN5相関と周期k点積分を扱う。"
        },
        "metadata_review": {
          "level": "method-specific primary-source and released-code inspection; saved 2026-11-21 results read; no new numerical run",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Treating this helium example as validated GGA/hybrid, molecular, periodic or excited-state software.",
              "Interpreting agreement within the same approximation as agreement with experiment or a correlated exact solution."
            ],
            "ja": [
              "このHe例をGGA・hybrid・分子・周期系・励起の検証済み実装として使う。",
              "同じ近似同士の一致を実験や相関を含む厳密解への一致と解釈する。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Checked closed-shell helium occupations and exchange-only lda_x.",
                "ja": "Heの閉殻占有とlda_xの交換のみ近似を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Specified distinct isolated-helium orbital and Hartree boundaries.",
                "ja": "孤立Heの軌道とHartree場に異なる境界を使用。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Separated general KS theory from the implemented approximation and symmetry.",
                "ja": "KSの一般定式化と実装した1近似・1対称性を区別。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Distinguished total density n from radial density p and specified atomic units.",
                "ja": "全密度nと動径密度pを区別し、原子単位系を指定。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Find helium ground-state density and energy for a specified approximate functional.",
            "ja": "選んだ近似汎関数の下でHeの基底状態密度とエネルギーを求める。"
          },
          "use_when": {
            "en": [
              "Keep potentials and total energies consistent with an explicitly specified exchange functional.",
              "Compare radial differences against independent PySCF RKS/Libxc references for the same exchange-only model."
            ],
            "ja": [
              "明示した交換汎関数からポテンシャルと全エネルギーを整合して求める。",
              "同じ交換のみモデルで動径差分と独立PySCF RKS/Libxc参照を比較する。"
            ]
          },
          "variant": {
            "en": "Spin-unpolarized spherical 1s² KS equations with Dirac exchange only, not a general LDA including correlation.",
            "ja": "Dirac交換のみ・スピン非偏極・球対称1s²のKS方程式。相関を追加した一般LDAではない。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "helium(model='lda_x'); lda_exchange",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/atomic_radial.py"
              },
              {
                "kind": "tests",
                "label": "test_lda_exchange_is_functional_derivative_of_the_same_energy; test_helium_scf_and_independent_reference",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/test_atomic_radial.py"
              },
              {
                "kind": "independent-reference",
                "label": "calculate: RKS with explicit LDA_X, and independently evaluated Gaussian integrals/Libxc",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/reference_pyscf.py"
              },
              {
                "kind": "saved-reference",
                "label": "Stored RKS functional, basis/grid convergence and versions",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/reference-pyscf.json"
              },
              {
                "kind": "saved-output",
                "label": "helium.independent_comparison and helium.refinement",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/results.json"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "No new run or accuracy audit of correlation, spin polarization, molecular/periodic DFT or excitations.",
                "The original papers' complete derivations have not been reproduced."
              ],
              "ja": [
                "新規再実行、相関・スピン分極・分子・周期DFT・励起精度は点検対象外。",
                "原論文の全導出を再現したものではない。"
              ]
            },
            "summary": {
              "en": "This inspection reads the released implementation, tests and saved results; it does not rerun the calculation. Inspected helium('lda_x')/lda_exchange, functional-derivative, SCF and energy-accounting tests, and saved RKS comparisons. Checked the reference script's 'LDA_X,' against official syntax. New library-backed periodic-He validation is recorded separately.",
              "ja": "既存公開版の実装・検査・保存結果を読んだ点検であり、この点検では再実行していません。helium('lda_x')・lda_exchange、汎関数微分・SCF・エネルギー会計の検査、保存RKS比較を確認。reference_pyscf.pyの'LDA_X,'を公式文法と照合。 周期Heの新しいライブラリ実行検証は別記録に掲載。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Kohn–Sham density functional theory / DFT",
          "ja": "Kohn–Sham密度汎関数法"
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
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#kohn-sham-dft",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#kohn-sham-dft"
        },
        "references": [
          {
            "bibliography_id": "hohenberg1964",
            "id": "hohenberg1964",
            "kind": "primary-research",
            "label": "Hohenberg, P. and Kohn, W. (1964). Inhomogeneous Electron Gas.",
            "role": "formulation",
            "scope": "Ground-state density-functional foundation, distinct from the adopted Dirac exchange approximation.",
            "supports": {
              "en": "Ground-state density-functional foundation, distinct from the adopted Dirac exchange approximation.",
              "ja": "基底状態の密度汎関数による定式化の基礎。具体的なDirac交換近似とは別。"
            },
            "url": "https://doi.org/10.1103/PhysRev.136.B864",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher Abstract and bibliographic record; full paper not read",
              "url": "https://journals.aps.org/pr/abstract/10.1103/PhysRev.136.B864"
            }
          },
          {
            "bibliography_id": "kohn1965",
            "id": "kohn1965",
            "kind": "primary-research",
            "label": "Kohn, W. and Sham, L. J. (1965). Self-Consistent Equations Including Exchange and Correlation Effects.",
            "role": "original-method",
            "scope": "Self-consistent noninteracting-orbital formulation with exchange-correlation effective potentials.",
            "supports": {
              "en": "Self-consistent noninteracting-orbital formulation with exchange-correlation effective potentials.",
              "ja": "非相互作用軌道と交換相関有効場の自己無撞着定式化。"
            },
            "url": "https://doi.org/10.1103/PhysRev.140.A1133",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher Abstract and bibliographic record; full paper not read",
              "url": "https://journals.aps.org/pr/abstract/10.1103/PhysRev.140.A1133"
            }
          },
          {
            "bibliography_id": "dirac1930",
            "id": "dirac1930",
            "kind": "primary-research",
            "label": "Dirac, P. A. M. (1930). Note on Exchange Phenomena in the Thomas Atom.",
            "role": "adopted-variant",
            "scope": "Historical local-density exchange origin; the released code does not reproduce the historical Thomas-atom calculation.",
            "supports": {
              "en": "Historical local-density exchange origin; the released code does not reproduce the historical Thomas-atom calculation.",
              "ja": "交換のみ局所密度項の原型。歴史的Thomas原子計算そのものを再現したのではない。"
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
            "id": "pyscf-dft-functional-syntax",
            "kind": "official-documentation",
            "label": "PySCF documentation: Density functional theory (DFT)",
            "role": "reference-solution",
            "scope": "Documents the reference engine's exchange/correlation string syntax; LDA_X, leaves correlation empty. It does not validate the atlas implementation.",
            "supports": {
              "en": "Documents exchange/correlation syntax in the reference engine; an empty part after the comma omits correlation.",
              "ja": "独立参照側の汎関数指定を確認する資料。コンマの後を空にすると相関を含めない。"
            },
            "url": "https://pyscf.org/user/dft.html",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Theory; Predefined xc Functionals and Functional Aliases; Customizing xc functionals (comma-separated exchange/correlation grammar)",
              "url": "https://pyscf.org/user/dft.html"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Solve self-consistently for electron density using noninteracting orbitals and an exchange-correlation functional. The isolated-He example uses Dirac exchange only; the fixed periodic-He PySCF workflow adds VWN5 correlation.",
          "ja": "非相互作用軌道と交換相関汎関数で電子密度を自己無撞着に求める。孤立HeはDirac交換のみ、固定周期HeはPySCFによるLDA交換＋VWN5相関の限定例を公開。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "No new SCF, external-reference regeneration, complete-basis or correlated-exact helium claim.",
                "ja": "有限基底HFや交換のみLDAを相関込みの厳密Heとは呼びません。独立参照の再生成は0回です。"
              },
              {
                "en": "No new SCF/DFTK/PySCF run, no basis/k/cutoff scans; preserve all old values and criteria. The He GTH is local-only, so its saved success does not test nonlocal projectors.",
                "ja": "新電子計算や基底・k点・cutoff走査は0回です。局所Heの成功を非局所擬ポテンシャルへ拡張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "atomic-reference-cards",
                "periodic-he-reference-cards"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: Hydrogenic formulas and immutable finite-basis helium reference cards, Immutable periodic-helium energy and force reference audit. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：H/Heの式・密度・固定参照カード、保存周期Heエネルギー・力の参照台帳。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [],
        "units": "Atomic/molecular examples: Atomic units (hbar=m_e=e=4 pi epsilon_0=1): r in bohr, energies/effective potentials in hartree, and normalized reduced orbitals u in bohr^(-1/2). Positive electron-number density n(r) is in bohr^(-3); radial number density p(r)=4 pi r^2 n(r) is in bohr^(-1), with integral p dr=N. p is not signed charge density. Periodic He: bohr, inverse bohr and hartree per neutral primitive cell; reciprocal-lattice fractional k coordinates.",
        "units_ja": "原子・分子の実行例：原子単位系（ℏ=mₑ=e=4πε₀=1）。rはbohr、エネルギー・有効ポテンシャルはhartree、規格化した縮約軌道uはbohr⁻¹ᐟ²。正の電子数密度n(r)はbohr⁻³、動径電子数密度p(r)=4πr²n(r)はbohr⁻¹、∫p dr=N。pは符号付き電荷密度ではありません。 周期He：bohr・逆bohr・中性基本セル当たりhartree、逆格子での分率k座標。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/97",
        "record_sha256": "6063bd5d20cf4028f6a77fcdb65dd154b8f46929e8efb8dc2c211263aa9cb003",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#kohn-sham-dft",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#kohn-sham-dft"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Solve self-consistently for electron density using noninteracting orbitals and an exchange-correlation functional. The isolated-He example uses Dirac exchange only; the fixed periodic-He PySCF workflow adds VWN5 correlation. Atomic/molecular example scope: Separate exact-functional theory from the adopted Dirac exchange-only approximation. LDA correlation, GGA, meta-GGA, hybrids, spin polarization, molecules, periodic bands and excitations are not implemented. Grid convergence or agreement with an independent implementation of the same model does not establish functional accuracy. KS eigenvalues are not generally excitation energies. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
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
      "title": "Kohn–Sham density functional theory / DFT",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-kohn-sham-dft"
    },
    "coverage": "Resource metadata for method kohn-sham-dft. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_kohn_sham_dft.md",
        "id": {
          "type": "local",
          "value": "nma-method-kohn-sham-dft-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Solve self-consistently for electron density using noninteracting orbitals and an exchange-correlation functional. The isolated-He example uses Dirac exchange only; the fixed periodic-He PySCF workflow adds VWN5 correlation. Atomic/molecular example scope: Separate exact-functional theory from the adopted Dirac exchange-only approximation. LDA correlation, GGA, meta-GGA, hybrids, spin polarization, molecules, periodic bands and excitations are not implemented. Grid convergence or agreement with an independent implementation of the same model does not establish functional accuracy. KS eigenvalues are not generally excitation energies. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
        "keywords": [
          "method",
          "kohn-sham-dft",
          "Kohn–Sham密度汎関数法",
          "Kohn–Sham density functional theory / DFT",
          "DFT",
          "密度汎関数法",
          "密度汎関数理論",
          "コーン・シャム",
          "density functional theory",
          "nma-method-kohn-sham-dft"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Kohn–Sham density functional theory / DFT",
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
  "id": "nma-method-kohn-sham-dft",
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
    "kohn-sham-dft",
    "Kohn–Sham密度汎関数法",
    "Kohn–Sham density functional theory / DFT",
    "DFT",
    "密度汎関数法",
    "密度汎関数理論",
    "コーン・シャム",
    "density functional theory",
    "nma-method-kohn-sham-dft"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Kohn–Sham density functional theory / DFT",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-kohn-sham-dft",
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

# Kohn–Sham density functional theory / DFT

Metadata record describing an atlas method resource. Solve self-consistently for electron density using noninteracting orbitals and an exchange-correlation functional. The isolated-He example uses Dirac exchange only; the fixed periodic-He PySCF workflow adds VWN5 correlation. Atomic/molecular example scope: Separate exact-functional theory from the adopted Dirac exchange-only approximation. LDA correlation, GGA, meta-GGA, hybrids, spin polarization, molecules, periodic bands and excitations are not implemented. Grid convergence or agreement with an independent implementation of the same model does not establish functional accuracy. KS eigenvalues are not generally excitation energies. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.

## Identity and scope

- Card ID: nma-method-kohn-sham-dft
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/97
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Kohn–Sham密度汎関数法

非相互作用軌道と交換相関汎関数で電子密度を自己無撞着に求める。孤立HeはDirac交換のみ、固定周期HeはPySCFによるLDA交換＋VWN5相関の限定例を公開。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
