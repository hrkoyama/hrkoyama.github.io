---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated. Fixed asymmetric two-He cell (5-bohr cubic lattice, four valence electrons, unpolarized integer occupations, local GTH and LDA_X plus VWN5). A library-backed PySCF validation driver; not physical equilibrium helium or long-time MD.",
      "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000111",
      "kind": "case",
      "legacy_ids": [
        "periodic-he-forces"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000111/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "cae209bb20560cd8cd436ee0c6252de8cfb83787cb041f12098c84227d06c9ad"
            },
            {
              "path": "code/periodic-forces/2026-11-22/inputs.json",
              "role": "input",
              "sha256": "d25fe56cf92f1486d9553ead5e7851db49fb3f319b7d32d7813278cc4103c097"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000111/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "97a9c69b863c43e741306822f663b77eaa1f9f261d60e4a890c4a3e2d4599d06"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000111/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000111/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "93afa28a0ebcc66e4c11cd4cb7a30294625961eb41286651a45f5d66d48bd5ce"
            },
            {
              "path": "code/periodic-forces/2026-11-22/inputs.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "81dcce5412b2700d85260b3a18be341200250ec0f7c856e950623c9c146323af"
            },
            {
              "path": "code/periodic-forces/2026-11-22/reference-dftk.json",
              "role": "reference",
              "sha256": "f4beb96c3672066378e34ad756ea9a2b08aab10c5b16aae31537644b23303db7"
            },
            {
              "path": "code/periodic-forces/2026-11-22/results/result.json",
              "role": "saved-result",
              "sha256": "dfdb8284a52b5dfb7f4e6acc790b60ff2378068b498d9c27bd4de30984d231a5"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
            "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
          },
          "problem_refs": [
            "NMA-P-000109@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000014@00"
          ]
        }
      ]
    },
    "legacy_id": "periodic-he-forces",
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
      "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
      "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
    },
    "original_metadata_description": {
      "en": "Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.",
      "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Fixed asymmetric two-He cell (5-bohr cubic lattice, four valence electrons, unpolarized integer occupations, local GTH and LDA_X plus VWN5). A library-backed PySCF validation driver; not physical equilibrium helium or long-time MD.",
          "ja": "固定した非対称2原子Heセル（5 bohr立方、4価電子、非偏極・整数占有、局所GTH、LDA_X＋VWN5）。PySCFライブラリを使う検証ドライバー。物理的な平衡He物質や長時間MDではありません。"
        },
        "boundaries": {
          "en": "Three-dimensional Bloch periodic boundaries. Two He atoms and four valence electrons per neutral cell. Cartesian derivatives of the total energy including ionic Ewald interactions.",
          "ja": "3次元Bloch周期境界。中性セルにHe2原子・価電子4個。イオンEwald項を含む全エネルギーのCartesian微分。"
        },
        "checks": [
          {
            "comparison": "all_true",
            "description": {
              "en": "All fixed-input numerical checks",
              "ja": "固定入力の全数値判定"
            },
            "id": "numerical-flags",
            "pointer": "/checks"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Fixed-input SHA-256",
              "ja": "固定入力のSHA-256"
            },
            "expected": "d25fe56cf92f1486d9553ead5e7851db49fb3f319b7d32d7813278cc4103c097",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Independent-reference SHA-256",
              "ja": "独立参照のSHA-256"
            },
            "expected": "f4beb96c3672066378e34ad756ea9a2b08aab10c5b16aae31537644b23303db7",
            "id": "reference-provenance",
            "pointer": "/reference_sha256"
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "finite_difference_max_error (definitions and units in reading)",
              "ja": "finite_difference_max_error（定義・単位は解説）"
            },
            "id": "finite_difference_max_error",
            "pointer": "/metrics/finite_difference_max_error",
            "tolerance": 2e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "finite_difference_scan_max_error (definitions and units in reading)",
              "ja": "finite_difference_scan_max_error（定義・単位は解説）"
            },
            "id": "finite_difference_scan_max_error",
            "pointer": "/metrics/finite_difference_scan_max_error",
            "tolerance": 1e-05
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_electron_count_error (definitions and units in reading)",
              "ja": "max_electron_count_error（定義・単位は解説）"
            },
            "id": "max_electron_count_error",
            "pointer": "/metrics/max_electron_count_error",
            "tolerance": 1e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_orthogonality_error (definitions and units in reading)",
              "ja": "max_orthogonality_error（定義・単位は解説）"
            },
            "id": "max_orthogonality_error",
            "pointer": "/metrics/max_orthogonality_error",
            "tolerance": 1e-07
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_energy_reconstruction_error (definitions and units in reading)",
              "ja": "max_energy_reconstruction_error（定義・単位は解説）"
            },
            "id": "max_energy_reconstruction_error",
            "pointer": "/metrics/max_energy_reconstruction_error",
            "tolerance": 1e-08
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "min_sampled_ks_gap (definitions and units in reading)",
              "ja": "min_sampled_ks_gap（定義・単位は解説）"
            },
            "id": "min_sampled_ks_gap",
            "pointer": "/metrics/min_sampled_ks_gap",
            "tolerance": 0.1
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_overlap_condition (definitions and units in reading)",
              "ja": "max_overlap_condition（定義・単位は解説）"
            },
            "id": "max_overlap_condition",
            "pointer": "/metrics/max_overlap_condition",
            "tolerance": 100000000000.0
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "finest_net_force (definitions and units in reading)",
              "ja": "finest_net_force（定義・単位は解説）"
            },
            "id": "finest_net_force",
            "pointer": "/metrics/finest_net_force",
            "tolerance": 1e-07
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "bomd_position_step_difference (definitions and units in reading)",
              "ja": "bomd_position_step_difference（定義・単位は解説）"
            },
            "id": "bomd_position_step_difference",
            "pointer": "/metrics/bomd_position_step_difference",
            "tolerance": 1e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "kpoint_last_change (definitions and units in reading)",
              "ja": "kpoint_last_change（定義・単位は解説）"
            },
            "id": "kpoint_last_change",
            "pointer": "/metrics/kpoint_last_change",
            "tolerance": 0.001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "basis_last_change (definitions and units in reading)",
              "ja": "basis_last_change（定義・単位は解説）"
            },
            "id": "basis_last_change",
            "pointer": "/metrics/basis_last_change",
            "tolerance": 0.0001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "basis-k2_last_change (definitions and units in reading)",
              "ja": "basis-k2_last_change（定義・単位は解説）"
            },
            "id": "basis-k2_last_change",
            "pointer": "/metrics/basis-k2_last_change",
            "tolerance": 0.0001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "auxiliary_last_change (definitions and units in reading)",
              "ja": "auxiliary_last_change（定義・単位は解説）"
            },
            "id": "auxiliary_last_change",
            "pointer": "/metrics/auxiliary_last_change",
            "tolerance": 1e-05
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "scf_last_change (definitions and units in reading)",
              "ja": "scf_last_change（定義・単位は解説）"
            },
            "id": "scf_last_change",
            "pointer": "/metrics/scf_last_change",
            "tolerance": 1e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_reference_force_error (definitions and units in reading)",
              "ja": "max_reference_force_error（定義・単位は解説）"
            },
            "id": "max_reference_force_error",
            "pointer": "/metrics/max_reference_force_error",
            "tolerance": 0.0002
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_reference_energy_error (definitions and units in reading)",
              "ja": "max_reference_energy_error（定義・単位は解説）"
            },
            "id": "max_reference_energy_error",
            "pointer": "/metrics/max_reference_energy_error",
            "tolerance": 0.0002
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_tight_scf_commutator (definitions and units in reading)",
              "ja": "max_tight_scf_commutator（定義・単位は解説）"
            },
            "id": "max_tight_scf_commutator",
            "pointer": "/metrics/max_tight_scf_commutator",
            "tolerance": 1e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "bomd_full_step_energy_defect (definitions and units in reading)",
              "ja": "bomd_full_step_energy_defect（定義・単位は解説）"
            },
            "id": "bomd_full_step_energy_defect",
            "pointer": "/metrics/bomd_full_step_energy_defect",
            "tolerance": 1e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "bomd_two_half_steps_energy_defect (definitions and units in reading)",
              "ja": "bomd_two_half_steps_energy_defect（定義・単位は解説）"
            },
            "id": "bomd_two_half_steps_energy_defect",
            "pointer": "/metrics/bomd_two_half_steps_energy_defect",
            "tolerance": 1e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "reference_cutoff_force_change (definitions and units in reading)",
              "ja": "reference_cutoff_force_change（定義・単位は解説）"
            },
            "id": "reference_cutoff_force_change",
            "pointer": "/metrics/reference_cutoff_force_change",
            "tolerance": 1e-05
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "reference_finite_difference_max_error (definitions and units in reading)",
              "ja": "reference_finite_difference_max_error（定義・単位は解説）"
            },
            "id": "reference_finite_difference_max_error",
            "pointer": "/metrics/reference_finite_difference_max_error",
            "tolerance": 1e-05
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.54.1703",
            "https://doi.org/10.1139/p80-159",
            "https://doi.org/10.1063/5.0006074",
            "https://proceedings.juliacon.org/papers/10.21105/jcon.00069",
            "https://onlinelibrary.wiley.com/doi/10.1002/andp.19273892002",
            "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.2471",
            "https://journals.aps.org/pr/abstract/10.1103/PhysRev.56.340",
            "https://www.tandfonline.com/doi/abs/10.1080/00268976900100941",
            "https://pubs.rsc.org/en/content/articlelanding/2005/cp/b509494a"
          ],
          "title": {
            "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
            "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-forces/",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run.py --input inputs.json --output output",
          "run_argv": [
            "python",
            "run.py",
            "--input",
            "inputs.json",
            "--output",
            "{output}"
          ],
          "tests": "python -m pytest -q test_periodic_forces.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "test_periodic_forces.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/requirements.txt"
        },
        "execution_group": "periodic-he-forces",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject invalid models, nonfinite values, altered references, SCF nonconvergence and missed force/refinement criteria. Do not pass unconverged forces to BOMD. A short step comparison does not establish long-time NVE conservation.",
          "ja": "不正モデル・非有限値・参照の改変・SCF未収束・力/収束公差不達を拒否。未収束の力をBOMDへ渡さない。短い刻み比較は長時間NVEを保証しない。"
        },
        "id": "periodic-he-forces",
        "inputs": {
          "path": "inputs.json",
          "sha256": "d25fe56cf92f1486d9553ead5e7851db49fb3f319b7d32d7813278cc4103c097",
          "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/inputs.json"
        },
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
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "results/result.json",
            "sha256": "dfdb8284a52b5dfb7f4e6acc790b60ff2378068b498d9c27bd4de30984d231a5",
            "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/results/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "results/solution.csv",
            "sha256": "099c48b82588f1d9858e91f12a96dd8cef364df91d47e28f9e73926318dfd05b",
            "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/results/solution.csv"
          },
          {
            "format": "csv",
            "generated_path": "scf.csv",
            "id": "scf",
            "path": "results/scf.csv",
            "sha256": "d20c85b6983c8b269b4a11c9141ef606934ca05efd5342dc3b2087451a346148",
            "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/results/scf.csv"
          },
          {
            "format": "csv",
            "generated_path": "finite-difference.csv",
            "id": "finite-difference",
            "path": "results/finite-difference.csv",
            "sha256": "cd8aafc3868abc055a2b383732c348ae76bdd7251568b7bae94e6adecc489bae",
            "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/results/finite-difference.csv"
          }
        ],
        "problem_id": "periodic-he-forces",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/periodic-forces/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-forces/"
        },
        "references": [
          {
            "description": {
              "en": "Independent DFTK plane waves: Gamma/2³ analytic forces, eight cutoff settings and all-six-coordinate energy finite differences. State shared Libxc formulas and different finite-basis limits.",
              "ja": "独立DFTK平面波計算：Γ／2³の解析力、8カットオフ設定、全6座標のエネルギー有限差分。共通Libxcと異なる有限基底の制約を明記。"
            },
            "path": "reference-dftk.json",
            "sha256": "f4beb96c3672066378e34ad756ea9a2b08aab10c5b16aae31537644b23303db7",
            "type": "independent-numerical-reference",
            "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/reference-dftk.json"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.54.1703"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1139/p80-159"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1063/5.0006074"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://proceedings.juliacon.org/papers/10.21105/jcon.00069"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://onlinelibrary.wiley.com/doi/10.1002/andp.19273892002"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.2471"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://journals.aps.org/pr/abstract/10.1103/PhysRev.56.340"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://www.tandfonline.com/doi/abs/10.1080/00268976900100941"
          },
          {
            "description": {
              "en": "Primary formulation, analytic differentiation or independent implementation; reading states review depth.",
              "ja": "原法・解析微分・独立実装の文献。確認範囲は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://pubs.rsc.org/en/content/articlelanding/2005/cp/b509494a"
          }
        ],
        "release": {
          "archive_directory": "periodic-forces-2026-11-22",
          "download": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/periodic-forces-2026-11-22.zip",
          "family": "periodic-forces",
          "manifest": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/source-manifest.json",
          "manifest_sha256": "57f7180fcaf148dcffa60f2a689e7e39b2938fb4083c642d3ac7cc1813cccbc8",
          "sha256": "137d7981769d503d231b0c4bcc60a2ca61746faaadd0ee39d544dcf4efa07b19",
          "verification": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.",
          "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
        },
        "shared_runner_cases": [
          "periodic-he-forces"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original driver and validation code is MIT. PySCF, DFTK, Libxc and GTH/Gaussian basis data retain their own terms. Inputs, numerical data, figures and prose retain item-specific terms; this registry adds no blanket permission.",
            "ja": "自作ドライバー・検証コードはMIT。PySCF・DFTK・LibxcとGTH／Gaussian基底データはそれぞれの条件を保持。入力・数値・図・本文は個別条件。本台帳は一括許諾を追加しません。"
          }
        },
        "units": {
          "en": "Atomic units: energy hartree/cell, force hartree/bohr, coordinates bohr, masses electron masses and atomic time.",
          "ja": "原子単位：エネルギー hartree/cell、力 hartree/bohr、核座標 bohr、質量 電子質量、時間 原子時間。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000109",
      "NMA-S-000014",
      "nma-method-electronic-bases",
      "nma-method-k-point",
      "nma-method-kohn-sham-dft",
      "nma-method-pseudopotentials",
      "nma-method-scf",
      "nma-method-xc-functionals"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/21",
        "record_sha256": "0e3b5b3fd18b840ccbd1666b4574aa020b9a4b2677df8d36a4f38f35f537aa57",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/periodic-forces/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-forces/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated. Fixed asymmetric two-He cell (5-bohr cubic lattice, four valence electrons, unpolarized integer occupations, local GTH and LDA_X plus VWN5). A library-backed PySCF validation driver; not physical equilibrium helium or long-time MD.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000111"
    },
    "coverage": "Resource metadata for case periodic-he-forces. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000111.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000111-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated. Fixed asymmetric two-He cell (5-bohr cubic lattice, four valence electrons, unpolarized integer occupations, local GTH and LDA_X plus VWN5). A library-backed PySCF validation driver; not physical equilibrium helium or long-time MD.",
        "keywords": [
          "case",
          "periodic-he-forces",
          "周期He₂の原子間力：解析力・有限差分・BOMD接続",
          "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
          "kohn-sham-dft",
          "electronic-bases",
          "scf",
          "xc-functionals",
          "pseudopotentials",
          "k-point",
          "NMA-C-000111"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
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
  "id": "NMA-C-000111",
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
    "case",
    "periodic-he-forces",
    "周期He₂の原子間力：解析力・有限差分・BOMD接続",
    "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
    "kohn-sham-dft",
    "electronic-bases",
    "scf",
    "xc-functionals",
    "pseudopotentials",
    "k-point",
    "NMA-C-000111"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000111",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000109",
      "target_label": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
      "type": "references"
    },
    {
      "target": "NMA-S-000014",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-electronic-bases",
      "target_label": "Electronic-structure basis sets",
      "type": "references"
    },
    {
      "target": "nma-method-k-point",
      "target_label": "Periodic electronic structure and k-point sampling",
      "type": "references"
    },
    {
      "target": "nma-method-kohn-sham-dft",
      "target_label": "Kohn–Sham density functional theory / DFT",
      "type": "references"
    },
    {
      "target": "nma-method-pseudopotentials",
      "target_label": "Pseudopotentials and PAW",
      "type": "references"
    },
    {
      "target": "nma-method-scf",
      "target_label": "Self-consistent field iteration / SCF",
      "type": "references"
    },
    {
      "target": "nma-method-xc-functionals",
      "target_label": "LDA, GGA and hybrid functionals",
      "type": "references"
    }
  ],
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

# Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface

Metadata record describing an atlas case resource. Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated. Fixed asymmetric two-He cell (5-bohr cubic lattice, four valence electrons, unpolarized integer occupations, local GTH and LDA_X plus VWN5). A library-backed PySCF validation driver; not physical equilibrium helium or long-time MD.

## Identity and scope

- Card ID: NMA-C-000111
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/21
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

周期He₂の原子間力：解析力・有限差分・BOMD接続

非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000109 — Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface
- NMA-S-000014 — Shared numerical-methods package
- nma-method-electronic-bases — Electronic-structure basis sets
- nma-method-k-point — Periodic electronic structure and k-point sampling
- nma-method-kohn-sham-dft — Kohn–Sham density functional theory / DFT
- nma-method-pseudopotentials — Pseudopotentials and PAW
- nma-method-scf — Self-consistent field iteration / SCF
- nma-method-xc-functionals — LDA, GGA and hybrid functionals
