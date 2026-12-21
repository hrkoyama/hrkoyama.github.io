---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Fixed neutral two-electron closed-shell cell with integer occupations. Explicit Gamma-centered fractional k coordinates and equal weights. Independent DFTK uses identical GTH coefficients and Libxc functionals; no fitted energy shifts.",
      "ja": "固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000110",
      "kind": "case",
      "legacy_ids": [
        "periodic-he-dft"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000110/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "811e993082014a158c7b4a45b6a51e01a6007fc032292277b60dd6fc50fd18ad"
            },
            {
              "path": "code/periodic-dft/2026-11-22/inputs.json",
              "role": "input",
              "sha256": "d8558a1e6dec13e2c2246d82d387223bf8bbe4d151e41ef3afb993ddbbafea84"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000110/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "64544e4e32c457b22d4e509a5d9f8ad89034377deeba9b52efea0047006c4a1d"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000110/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000110/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "b84758932317fc11ca123c8242b1dfbe68997bdb8f3913049d79e9d5ba362298"
            },
            {
              "path": "code/periodic-dft/2026-11-22/inputs.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "606caa2edfa14f751d081dc9d7f30a59d7a7a78678bb88e695997fd16a3b221c"
            },
            {
              "path": "code/periodic-dft/2026-11-22/reference-dftk.json",
              "role": "reference",
              "sha256": "ca0538ef07976b8aea55e715e60445c3637fe39c36abe0fc250c4115bf6a0731"
            },
            {
              "path": "code/periodic-dft/2026-11-22/results/result.json",
              "role": "saved-result",
              "sha256": "50bdae51c0ce0779a0bfd283e0caa5fa0d9e47837ded3e4c610c9153240f2d7e"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
            "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
          },
          "problem_refs": [
            "NMA-P-000108@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000013@00"
          ]
        }
      ]
    },
    "legacy_id": "periodic-he-dft",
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
      "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
      "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
    },
    "original_metadata_description": {
      "en": "Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated.",
      "ja": "固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Fixed neutral two-electron closed-shell cell with integer occupations. Explicit Gamma-centered fractional k coordinates and equal weights. Independent DFTK uses identical GTH coefficients and Libxc functionals; no fitted energy shifts.",
          "ja": "固定中性セル・2電子閉殻、整数占有。Γ中心の分率k座標と一様重みを保存。同一のGTH係数・Libxc汎関数で独立DFTKと比較し、エネルギー原点のフィットはしない。"
        },
        "boundaries": {
          "en": "Three-dimensional Bloch periodic boundaries. One He atom and two valence electrons per neutral primitive cell, including the ionic Ewald term.",
          "ja": "3次元Bloch周期境界。セル内He 1原子、価電子2、点電荷イオンのEwald項を含む中性セル。"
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
              "en": "Input SHA-256",
              "ja": "入力SHA-256"
            },
            "expected": "d8558a1e6dec13e2c2246d82d387223bf8bbe4d151e41ef3afb993ddbbafea84",
            "id": "input-provenance",
            "pointer": "/input_sha256"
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
            "tolerance": 0.001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "auxiliary_last_change (definitions and units in reading)",
              "ja": "auxiliary_last_change（定義・単位は解説）"
            },
            "id": "auxiliary_last_change",
            "pointer": "/metrics/auxiliary_last_change",
            "tolerance": 0.0001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "scf_last_change (definitions and units in reading)",
              "ja": "scf_last_change（定義・単位は解説）"
            },
            "id": "scf_last_change",
            "pointer": "/metrics/scf_last_change",
            "tolerance": 1e-07
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_reference_energy_error (definitions and units in reading)",
              "ja": "max_reference_energy_error（定義・単位は解説）"
            },
            "id": "max_reference_energy_error",
            "pointer": "/metrics/max_reference_energy_error",
            "tolerance": 0.001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_tight_scf_commutator (definitions and units in reading)",
              "ja": "max_tight_scf_commutator（定義・単位は解説）"
            },
            "id": "max_tight_scf_commutator",
            "pointer": "/metrics/max_tight_scf_commutator",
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
            "tolerance": 1e-08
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
            "tolerance": 10000000000.0
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1007/BF01339455",
            "https://doi.org/10.1103/PhysRevB.13.5188",
            "https://doi.org/10.1103/PhysRevB.54.1703",
            "https://doi.org/10.1139/p80-159",
            "https://doi.org/10.1063/5.0006074",
            "https://doi.org/10.21105/jcon.00069"
          ],
          "title": {
            "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
            "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/",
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
          "tests": "python -m pytest -q test_periodic_dft.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "test_periodic_dft.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/requirements.txt"
        },
        "execution_group": "periodic-he-dft",
        "expected_failures": [],
        "failure_scope": {
          "en": "Invalid inputs, excessive overlap conditioning, SCF nonconvergence and missed tolerances fail explicitly. Small residuals alone do not establish k/basis convergence or physical-model accuracy.",
          "ja": "不正入力・重なり行列の悪条件・SCF未収束・公差不達を明示して失敗。低い残差だけでk点／基底収束や物理モデルを保証しない。"
        },
        "id": "periodic-he-dft",
        "inputs": {
          "path": "inputs.json",
          "sha256": "d8558a1e6dec13e2c2246d82d387223bf8bbe4d151e41ef3afb993ddbbafea84",
          "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/inputs.json"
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
          "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
          "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "results/result.json",
            "sha256": "50bdae51c0ce0779a0bfd283e0caa5fa0d9e47837ded3e4c610c9153240f2d7e",
            "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/results/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "results/solution.csv",
            "sha256": "1e6268f7f5d16a99852279f09472d7b223215d4ac87fc1f8ebe281184d3b75b2",
            "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/results/solution.csv"
          },
          {
            "format": "csv",
            "generated_path": "scf.csv",
            "id": "scf",
            "path": "results/scf.csv",
            "sha256": "eccfd069ffc168e3e400e25ccfa48a57cd3c5a974d2f434d596fd4a29163ea58",
            "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/results/scf.csv"
          }
        ],
        "problem_id": "periodic-he-dft",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/periodic-dft/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/"
        },
        "references": [
          {
            "description": {
              "en": "Separately executed DFTK plane-wave KS-LDA at Gamma and 2³ for the same model, with cutoff convergence saved. Different finite orbital bases are compared within a stated tolerance, without machine-precision claims.",
              "ja": "別実行のDFTK平面波KS-LDA。Γ／2³で同一モデルを比較し、平面波打切り収束を保存。異なる有限軌道基底のため機械精度一致は要求しない。"
            },
            "path": "reference-dftk.json",
            "sha256": "ca0538ef07976b8aea55e715e60445c3637fe39c36abe0fc250c4115bf6a0731",
            "type": "independent-numerical-reference",
            "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/reference-dftk.json"
          },
          {
            "description": {
              "en": "Primary formulation or independent implementation; reading states review depth.",
              "ja": "原法・独立実装の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1007/BF01339455"
          },
          {
            "description": {
              "en": "Primary formulation or independent implementation; reading states review depth.",
              "ja": "原法・独立実装の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1103/PhysRevB.13.5188"
          },
          {
            "description": {
              "en": "Primary formulation or independent implementation; reading states review depth.",
              "ja": "原法・独立実装の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1103/PhysRevB.54.1703"
          },
          {
            "description": {
              "en": "Primary formulation or independent implementation; reading states review depth.",
              "ja": "原法・独立実装の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1139/p80-159"
          },
          {
            "description": {
              "en": "Primary formulation or independent implementation; reading states review depth.",
              "ja": "原法・独立実装の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1063/5.0006074"
          },
          {
            "description": {
              "en": "Primary formulation or independent implementation; reading states review depth.",
              "ja": "原法・独立実装の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.21105/jcon.00069"
          }
        ],
        "release": {
          "archive_directory": "periodic-dft-2026-11-22",
          "download": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/periodic-dft-2026-11-22.zip",
          "family": "periodic-dft",
          "manifest": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/source-manifest.json",
          "manifest_sha256": "1ac7fe2531934a598b7d9b69930c5a8a83f6b5bf2a67ae9f0616f35aa63f34fd",
          "sha256": "f331515e3ad419b5435dbf851553c6b853b28b2432801fc13c84109faa362df8",
          "verification": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated.",
          "ja": "固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。"
        },
        "shared_runner_cases": [
          "periodic-he-dft"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original driver and validation code is MIT. PySCF, DFTK, Libxc and GTH/Gaussian basis data retain their own terms. Inputs, numerical data, figures and prose retain item-specific terms; this registry adds no blanket permission.",
            "ja": "自作ドライバー・検証コードはMIT。PySCF・DFTK・LibxcとGTH／Gaussian基底データはそれぞれの条件を保持。入力・数値・図・本文は個別条件。本台帳は一括許諾を追加しません。"
          }
        },
        "units": {
          "en": "Atomic units: distances in bohr, energies in hartree per primitive cell and wavevectors in inverse bohr. Fractional k coordinates use reciprocal-lattice units.",
          "ja": "原子単位系：距離bohr、エネルギーhartree／基本セル、波数は逆bohr。分率k座標は逆格子基底での値。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000108",
      "NMA-S-000013",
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
        "pointer": "/examples/20",
        "record_sha256": "cfc3de13512425253ce8bb91e218464e4ffda6467edfb038495337d8f2795440",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/periodic-dft/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Fixed neutral two-electron closed-shell cell with integer occupations. Explicit Gamma-centered fractional k coordinates and equal weights. Independent DFTK uses identical GTH coefficients and Libxc functionals; no fitted energy shifts.",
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
      "title": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000110"
    },
    "coverage": "Resource metadata for case periodic-he-dft. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000110.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000110-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Fixed neutral two-electron closed-shell cell with integer occupations. Explicit Gamma-centered fractional k coordinates and equal weights. Independent DFTK uses identical GTH coefficients and Libxc functionals; no fitted energy shifts.",
        "keywords": [
          "case",
          "periodic-he-dft",
          "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF",
          "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
          "kohn-sham-dft",
          "electronic-bases",
          "scf",
          "xc-functionals",
          "pseudopotentials",
          "k-point",
          "NMA-C-000110"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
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
  "id": "NMA-C-000110",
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
    "periodic-he-dft",
    "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF",
    "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
    "kohn-sham-dft",
    "electronic-bases",
    "scf",
    "xc-functionals",
    "pseudopotentials",
    "k-point",
    "NMA-C-000110"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000110",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000108",
      "target_label": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
      "type": "references"
    },
    {
      "target": "NMA-S-000013",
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

# Periodic-He KS-LDA: Gamma, k meshes, basis and SCF

Metadata record describing an atlas case resource. Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated. Fixed neutral two-electron closed-shell cell with integer occupations. Explicit Gamma-centered fractional k coordinates and equal weights. Independent DFTK uses identical GTH coefficients and Libxc functionals; no fitted energy shifts.

## Identity and scope

- Card ID: NMA-C-000110
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/20
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF

固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000108 — Periodic-He KS-LDA: Gamma, k meshes, basis and SCF
- NMA-S-000013 — Shared numerical-methods package
- nma-method-electronic-bases — Electronic-structure basis sets
- nma-method-k-point — Periodic electronic structure and k-point sampling
- nma-method-kohn-sham-dft — Kohn–Sham density functional theory / DFT
- nma-method-pseudopotentials — Pseudopotentials and PAW
- nma-method-scf — Self-consistent field iteration / SCF
- nma-method-xc-functionals — LDA, GGA and hybrid functionals
