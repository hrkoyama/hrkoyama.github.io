---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Find a fixed point consistent with its effective field. Isolated He uses linear density mixing, H₂ an original RHF iteration, and periodic He PySCF SCF; each example checks residuals, iteration histories and termination. Atomic/molecular example scope: Energy change alone is insufficient. Electron number staying at two is an imposed consistency check, not independent physical validation. Agreement from alternative starts does not prove uniqueness, orbital stability or a global energy minimum. The Pulay reference is context for an unimplemented acceleration method, not the source of the simple density-mixing implementation. H₂ uses a separate molecular-integral implementation. Molecular DFT, general multicenter molecules, open shells and orbital-stability analysis remain unimplemented. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
      "ja": "密度と有効場が整合する固定点を求める。孤立Heでは線形密度混合、H₂では独自RHF反復、周期HeではPySCFのSCFを使い、各例で残差・反復履歴・終了理由を確認する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "scf",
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
      "en": "Self-consistent field iteration / SCF",
      "ja": "自己無撞着場反復（SCF）"
    },
    "original_metadata_description": {
      "en": "Find a fixed point consistent with its effective field. Isolated He uses linear density mixing, H₂ an original RHF iteration, and periodic He PySCF SCF; each example checks residuals, iteration histories and termination.",
      "ja": "密度と有効場が整合する固定点を求める。孤立Heでは線形密度混合、H₂では独自RHF反復、周期HeではPySCFのSCFを使い、各例で残差・反復履歴・終了理由を確認する。"
    },
    "records": [
      {
        "aliases": [
          "自己無撞着場",
          "self consistency",
          "density mixing"
        ],
        "assumptions": [
          "Atomic/molecular examples: Earlier helium branch: The fixed-point map is the released spherical He 1s² HF or exchange-only LDA radial model, not a general molecular or periodic SCF implementation.",
          "Atomic/molecular examples: Earlier helium branch: Mix input and output radial number densities: p_next=(1-alpha)p_in+alpha p_out, 0<alpha<=1; released baseline alpha=0.35 and an alternative start uses 0.7.",
          "Atomic/molecular examples: Earlier helium branch: Each eigenproblem normalizes u and sets p_out=2|u|^2, so the electron-number normalization is imposed within the iteration.",
          "Atomic/molecular examples: Earlier helium branch: Convergence requires input/output density L1<1e-9 electrons, |energy change|<1e-10 hartree, and the output-density-rebuilt orbital residual<1e-7 hartree; maximum 300 iterations.",
          "Atomic/molecular examples: Earlier helium branch: The atlas iteration implements no DIIS, Anderson or Newton acceleration. An independent PySCF reference may use its own solver algorithms.",
          "Atomic/molecular examples: Separate molecular branch: H2 RHF in finite s-Gaussian spaces, analytic one-/two-electron integrals and matrix SCF; see the H2 input and measured checks for its own tolerances.",
          "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals."
        ],
        "assumptions_ja": [
          "原子・分子の実行例：従来の原子例：固定点写像は公開する球対称He 1s²のHFまたは交換のみLDA動径モデルであり、汎用の分子・周期系SCF実装ではない。",
          "原子・分子の実行例：従来の原子例：入力・出力の動径電子数密度をp_next=(1−α)p_in+αp_out（0<α≤1）で混合。公開基本値α=0.35、別の初期値では0.7も用いる。",
          "原子・分子の実行例：従来の原子例：各固有値問題でuを規格化しp_out=2|u|²とするため、電子数の規格化は反復内で課している。",
          "原子・分子の実行例：従来の原子例：密度の入出力L1差<10⁻⁹電子数、|エネルギー変化|<10⁻¹⁰hartree、出力密度で再構成した軌道残差<10⁻⁷hartreeをすべて要求。最大300反復。",
          "原子・分子の実行例：従来の原子例：アトラス側の反復にDIIS・Anderson・Newton加速は未採用。独立PySCF参照は独自のソルバーを使いうる。",
          "原子・分子の実行例：別の分子例：H₂の有限s型Gaussian基底RHF。自作の1・2電子積分と行列SCFを用い、公差・収束はH₂入力と検証結果で確認する。",
          "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        ],
        "boundary_conditions": "Atomic/molecular examples: SCF mixing itself imposes no spatial boundary condition. The supplied helium fixed-point map uses reduced-orbital u(0)=u(r_max)=0 and an isolated finite-origin, N/r Hartree field; see the HF/KS/Hartree records. Separate H2 branch: isolated molecule, analytic whole-space Gaussian integrals; no finite radial box. Periodic He: three-dimensional Bloch boundaries in the fixed one-atom simple-cubic cell.",
        "boundary_conditions_ja": "原子・分子の実行例：SCF混合そのものに空間境界条件はない。与えたHe固定点写像が縮約軌道u(0)=u(r_max)=0と、原点で有限・遠方N/rの孤立Hartree場を規定する。HF・KS・Hartree項目を参照。 別のH₂側は孤立分子の全空間Gaussian解析積分で、有限の動径箱は設けない。 周期He：固定1原子単純立方セルの3次元Bloch境界。",
        "caution": {
          "en": "A small energy change alone is insufficient. Convergence also does not establish the lowest-energy stable electronic solution.",
          "ja": "小さいエネルギー変化だけで収束を宣言しません。収束した解が最低エネルギーの安定な電子状態である保証も別に検査します。"
        },
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "h2-rhf-uhf-fci",
            "h3plus-mp2-fci"
          ],
          "edition": "2026-11-25",
          "group": "quantum-small"
        },
        "example_scope": {
          "en": "Helium linear density mixing with density/energy/orbital-residual checks, alternative starts/mixing and explicit failure; no DIIS. A separate edition adds H₂ RHF in finite s-Gaussian bases.",
          "ja": "Heの線形密度混合、密度・エネルギー・軌道残差、初期値・混合率の比較と未収束を検証。DIISは含みません。 別配布版にH₂の有限s型Gaussian基底RHFの例を追加。"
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
        "id": "scf",
        "limitations": {
          "en": "Atomic/molecular example scope: Energy change alone is insufficient. Electron number staying at two is an imposed consistency check, not independent physical validation. Agreement from alternative starts does not prove uniqueness, orbital stability or a global energy minimum. The Pulay reference is context for an unimplemented acceleration method, not the source of the simple density-mixing implementation. H₂ uses a separate molecular-integral implementation. Molecular DFT, general multicenter molecules, open shells and orbital-stability analysis remain unimplemented. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
          "ja": "原子・分子の実行例の範囲：エネルギー変化だけで収束を宣言しない。電子数が2に保たれることは実装の整合性検査であり、独立な物理検証ではない。異なる初期値での一致も解の一意性・軌道安定性・大域的最低エネルギーを証明しない。Pulay文献は未採用の加速法の文脈用で、単純密度混合の実装出典ではない。 H₂では別の分子積分実装を用いる。分子DFT・一般多中心分子・開殻・軌道安定性解析は未実装。 周期He側では別のPySCFドライバーがVWN5相関と周期k点積分を扱う。"
        },
        "metadata_review": {
          "level": "method-specific primary-source and released-code inspection; saved 2026-11-21 results read; no new numerical run",
          "molecular_scope_note": {
            "en": "New H₂ closed-shell RHF example: original s-Gaussian integrals, independent PySCF comparisons, SCF residuals and basis refinement. Limited to finite s-type subspaces; does not validate general molecules, molecular DFT, periodic systems or correct dissociation.",
            "ja": "新しいH₂の閉殻RHF例：自作s型Gaussian積分、独立PySCF比較、SCF残差・基底拡大を確認。有限のs型部分空間に限定し、一般分子・分子DFT・周期系・正しい解離極限は検証しません。"
          },
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Assuming the same mixing and tolerances are generally suitable for metals, difficult systems or molecular SCF.",
              "Using iteration termination alone to establish stability, minimum energy or physical accuracy."
            ],
            "ja": [
              "金属・難収束系や汎用分子SCFで、この混合率と公差が常に適切とみなす。",
              "反復が停止した事実だけで安定性・最低エネルギー・物理精度を保証する。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected helium's density update, three stopping criteria and iteration cap.",
                "ja": "heliumの密度更新式、停止の3条件と反復上限を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Mixing has no intrinsic spatial boundary; the helium fixed-point map supplies it.",
                "ja": "混合アルゴリズム自体には境界がなく、Heの固定点写像が空間境界を与える。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Distinguished absent DIIS, imposed normalization versus independent checks, and convergence versus stability.",
                "ja": "DIIS未実装、正規化と独立検証の差、収束と安定性の差を明記。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified dimensionless mixing and normalization/units of each residual.",
                "ja": "混合率の無次元性と残差ごとの単位・規格化を明記。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Find a self-consistent fixed point of a specified density-dependent Hamiltonian and identify failure. A separate H₂ molecular RHF example extends the scope.",
            "ja": "指定した電子密度依存ハミルトニアンと密度の自己整合固定点を求め、未収束を識別する。 別実装のH₂分子RHFも学ぶ。"
          },
          "use_when": {
            "en": [
              "Compare mixing rates, starts and stopping criteria in a small helium model.",
              "Distinguish process completion from convergence, including an intentional one-iteration failure."
            ],
            "ja": [
              "小さなHeモデルで混合率・初期値・停止基準を比較する。",
              "正常終了と数値収束を区別し、反復上限1回の意図的な未収束を扱う。"
            ]
          },
          "variant": {
            "en": "Simple linear density mixing; joint density-L1, energy-change and output-density-rebuilt orbital-residual criteria, saved histories and explicit iteration-limit failure. Molecular integrals/matrix SCF for H₂ are in a separate edition.",
            "ja": "単純線形密度混合。密度L1差・エネルギー変化・出力密度で再構成した軌道残差のAND条件、履歴保存、反復上限による明示的未収束。 H₂側の分子積分・行列SCFは別配布版。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "helium: linear input-density mixing; joint stopping conditions; reason/max_iterations",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/atomic_radial.py"
              },
              {
                "kind": "tests",
                "label": "test_alternative_start_and_explicit_nonconvergence; test_helium_scf_and_independent_reference",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/test_atomic_radial.py"
              },
              {
                "kind": "input",
                "label": "helium mixing, alternative start, three tolerances and iteration limit",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json"
              },
              {
                "kind": "saved-output",
                "label": "helium.scf_histories; helium.alternative_starts; helium.expected_nonconvergence",
                "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/results.json"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "At the earlier inspection: No new run or verification of DIIS/Anderson/Newton methods or periodic-metal convergence.",
                "At the earlier inspection: No exhaustive stationary-solution or orbital-stability analysis."
              ],
              "ja": [
                "従来の点検時：新規再実行、DIIS・Anderson・Newton法や周期金属系の収束挙動は検証していない。",
                "従来の点検時：固定点の全解・軌道安定性を網羅する解析はない。"
              ]
            },
            "summary": {
              "en": "Historical atomic-code inspection: This inspection reads the released implementation, tests and saved results; it does not rerun the calculation. Inspected helium's input-density mixing and joint stopping test, alternative-start/max_iterations tests, saved histories and intentional nonconvergence. New H₂ execution, independent-reference and convergence receipts are supplied separately. New library-backed periodic-He validation is recorded separately.",
              "ja": "従来の原子コード点検の記録：既存公開版の実装・検査・保存結果を読んだ点検であり、この点検では再実行していません。heliumの入力密度混合・3条件の収束判定、初期値比較とmax_iterationsの検査、保存反復履歴・意図的未収束を確認。 H₂の新しい実行・独立参照・収束記録は別配布版を参照。 周期Heの新しいライブラリ実行検証は別記録に掲載。"
            }
          },
          "version": 1
        },
        "molecular_examples": [
          "h2-rhf"
        ],
        "molecular_scope": {
          "en": "New H₂ closed-shell RHF example: original s-Gaussian integrals, independent PySCF comparisons, SCF residuals and basis refinement. Limited to finite s-type subspaces; does not validate general molecules, molecular DFT, periodic systems or correct dissociation.",
          "ja": "新しいH₂の閉殻RHF例：自作s型Gaussian積分、独立PySCF比較、SCF残差・基底拡大を確認。有限のs型部分空間に限定し、一般分子・分子DFT・周期系・正しい解離極限は検証しません。"
        },
        "name": {
          "en": "Self-consistent field iteration / SCF",
          "ja": "自己無撞着場反復（SCF）"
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
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#scf",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#scf"
        },
        "references": [
          {
            "bibliography_id": "kohn1965",
            "id": "kohn1965",
            "kind": "primary-research",
            "label": "Kohn, W. and Sham, L. J. (1965). Self-Consistent Equations Including Exchange and Correlation Effects.",
            "role": "formulation",
            "scope": "Self-consistent density-dependent equations; not the source of the released mixing parameter or stopping tolerances.",
            "supports": {
              "en": "Self-consistent density-dependent equations; not the source of the released mixing parameter or stopping tolerances.",
              "ja": "密度依存有効場の自己無撞着方程式の文脈。公開混合率・停止公差の出典ではない。"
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
            "bibliography_id": "roothaan1951",
            "id": "roothaan1951",
            "kind": "primary-research",
            "label": "Roothaan, C. C. J. (1951). New Developments in Molecular Orbital Theory.",
            "role": "context",
            "scope": "Bibliographic entry point for molecular-orbital SCF, not the released radial helium iteration.",
            "supports": {
              "en": "Bibliographic entry point for molecular-orbital SCF, not the released radial helium iteration.",
              "ja": "分子軌道SCFの書誌的な入口。公開する動径He反復そのものではない。"
            },
            "url": "https://doi.org/10.1103/RevModPhys.23.69",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "metadata",
              "locator": "Publisher bibliographic record; abstract/full paper not available in retrieved view",
              "url": "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.23.69"
            }
          },
          {
            "bibliography_id": "pulay1980",
            "id": "pulay1980",
            "kind": "primary-research",
            "label": "Pulay, P. (1980). Convergence acceleration of iterative sequences. The case of SCF iteration.",
            "role": "context",
            "scope": "Context for DIIS-type convergence acceleration; not adopted by the released helium solver.",
            "supports": {
              "en": "Context for DIIS-type convergence acceleration; not adopted by the released helium solver.",
              "ja": "DIIS系の収束加速との比較用。公開Heソルバーでは採用していない。"
            },
            "url": "https://doi.org/10.1016/0009-2614(80)80396-4",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher-indexed abstract and bibliographic record; subsequent direct open returned HTTP 403; full paper not read",
              "url": "https://www.sciencedirect.com/science/article/pii/0009261480803964"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Find a fixed point consistent with its effective field. Isolated He uses linear density mixing, H₂ an original RHF iteration, and periodic He PySCF SCF; each example checks residuals, iteration histories and termination.",
          "ja": "密度と有効場が整合する固定点を求める。孤立Heでは線形密度混合、H₂では独自RHF反復、周期HeではPySCFのSCFを使い、各例で残差・反復履歴・終了理由を確認する。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Only two H2 geometries and two contracted s orbitals; no complete-basis dissociation curve. UHF is spin contaminated; FCI exactness is finite-basis only.",
                "ja": "UHFはスピン混入を持ちます。2幾何だけで完全な解離曲線や連続空間の厳密解を保証しません。"
              },
              {
                "en": "General molecular DFT, CC, large bases and general multireference methods remain unimplemented. Independent operator assembly is not an independent external chemistry-engine scalar reference.",
                "ja": "一般分子DFT・CC・一般多参照法は未実装です。MP2は変分的でなく、外部独立エンジンの新参照値も生成しません。"
              }
            ],
            "release": {
              "case_ids": [
                "h2-rhf-uhf-fci",
                "h3plus-mp2-fci"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI, A tiny three-center H3+ RHF / MP2 / FCI example. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：最小基底H2のRHF/UHF/FCI・2固定幾何、3中心H3+の小RHF/MP2/FCI模型。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [],
        "units": "Atomic/molecular examples: Mixing alpha and iteration number are dimensionless. Radial p is in bohr^(-1), integral |p_out-p_in| dr is electron number, and energy changes/normalized orbital residuals are in hartree. Published tolerances belong to this normalization and model. Molecular branch: normalized 3D AO functions in bohr^(-3/2); overlap, AO density matrix and electron count dimensionless; transformed Fock commutator in hartree. Molecular tolerances are stated separately. Periodic He: bohr, inverse bohr and hartree per neutral primitive cell; reciprocal-lattice fractional k coordinates.",
        "units_ja": "原子・分子の実行例：混合率αと反復回数は無次元。pはbohr⁻¹、∫|p_out−p_in|drは電子数、エネルギー変化と規格化した軌道残差はhartree。公開公差はこの規格化とモデルに対する値。 分子側：3次元AOはbohr^(−3/2)で規格化。重なり行列・AO密度行列・電子数は無次元、直交化したFock交換子はhartree。分子側の公差は別に記載。 周期He：bohr・逆bohr・中性基本セル当たりhartree、逆格子での分率k座標。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/98",
        "record_sha256": "17fd71983b8f4db0392a57bbeed910cf0a29ff45d2bb0fccd8263ecccd365e5b",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#scf",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#scf"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Find a fixed point consistent with its effective field. Isolated He uses linear density mixing, H₂ an original RHF iteration, and periodic He PySCF SCF; each example checks residuals, iteration histories and termination. Atomic/molecular example scope: Energy change alone is insufficient. Electron number staying at two is an imposed consistency check, not independent physical validation. Agreement from alternative starts does not prove uniqueness, orbital stability or a global energy minimum. The Pulay reference is context for an unimplemented acceleration method, not the source of the simple density-mixing implementation. H₂ uses a separate molecular-integral implementation. Molecular DFT, general multicenter molecules, open shells and orbital-stability analysis remain unimplemented. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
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
      "title": "Self-consistent field iteration / SCF",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-scf"
    },
    "coverage": "Resource metadata for method scf. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_scf.md",
        "id": {
          "type": "local",
          "value": "nma-method-scf-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Find a fixed point consistent with its effective field. Isolated He uses linear density mixing, H₂ an original RHF iteration, and periodic He PySCF SCF; each example checks residuals, iteration histories and termination. Atomic/molecular example scope: Energy change alone is insufficient. Electron number staying at two is an imposed consistency check, not independent physical validation. Agreement from alternative starts does not prove uniqueness, orbital stability or a global energy minimum. The Pulay reference is context for an unimplemented acceleration method, not the source of the simple density-mixing implementation. H₂ uses a separate molecular-integral implementation. Molecular DFT, general multicenter molecules, open shells and orbital-stability analysis remain unimplemented. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
        "keywords": [
          "method",
          "scf",
          "自己無撞着場反復（SCF）",
          "Self-consistent field iteration / SCF",
          "自己無撞着場",
          "self consistency",
          "density mixing",
          "nma-method-scf"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Self-consistent field iteration / SCF",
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
  "id": "nma-method-scf",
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
    "scf",
    "自己無撞着場反復（SCF）",
    "Self-consistent field iteration / SCF",
    "自己無撞着場",
    "self consistency",
    "density mixing",
    "nma-method-scf"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Self-consistent field iteration / SCF",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-scf",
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

# Self-consistent field iteration / SCF

Metadata record describing an atlas method resource. Find a fixed point consistent with its effective field. Isolated He uses linear density mixing, H₂ an original RHF iteration, and periodic He PySCF SCF; each example checks residuals, iteration histories and termination. Atomic/molecular example scope: Energy change alone is insufficient. Electron number staying at two is an imposed consistency check, not independent physical validation. Agreement from alternative starts does not prove uniqueness, orbital stability or a global energy minimum. The Pulay reference is context for an unimplemented acceleration method, not the source of the simple density-mixing implementation. H₂ uses a separate molecular-integral implementation. Molecular DFT, general multicenter molecules, open shells and orbital-stability analysis remain unimplemented. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.

## Identity and scope

- Card ID: nma-method-scf
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/98
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

自己無撞着場反復（SCF）

密度と有効場が整合する固定点を求める。孤立Heでは線形密度混合、H₂では独自RHF反復、周期HeではPySCFのSCFを使い、各例で残差・反復履歴・終了理由を確認する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
