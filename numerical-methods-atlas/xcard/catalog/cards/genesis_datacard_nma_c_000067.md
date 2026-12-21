---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Fixed nuclei, singlet restricted HF, one doubly occupied spatial orbital. Original Gaussian integrals and independent PySCF use identical geometries and bases.",
      "ja": "孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000067",
      "kind": "case",
      "legacy_ids": [
        "h2-rhf"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000067/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "5f937b72488902ceaa6902f285faed69d15603793901636badf73ef94675e9a8"
            },
            {
              "path": "code/molecular-hf/2026-11-22/inputs.json",
              "role": "input",
              "sha256": "28bb38cda99ac89fb43e8dd85f3b38126d7684293c14762debe7b5453fa57daf"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000067/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "fee7a5129ca40b04dbc3cb9517a28ee301691f028b8b1957d4c73be4fe020b2c"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000067/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000067/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "5fd5d2e8ef6b7a314c7b6a04d94ef7fe52dc0ed19ec2c0a93600770610635068"
            },
            {
              "path": "code/molecular-hf/2026-11-22/inputs.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "62d453d926787f5aea65e9c266acbd52c9d0ff460f2ecdb5a600c6a44082bb11"
            },
            {
              "path": "code/molecular-hf/2026-11-22/reference-pyscf.json",
              "role": "reference",
              "sha256": "3649493f9aeca86bcfeb058501f724400e97ad8bf4315c163d3230c70a314e72"
            },
            {
              "path": "code/molecular-hf/2026-11-22/results/result.json",
              "role": "saved-result",
              "sha256": "6ec4b8f0163b8001f919c2e529144ba5fa38750b5d42e2214ef983ad5c59a465"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
            "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
          },
          "problem_refs": [
            "NMA-P-000054@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000011@00"
          ]
        }
      ]
    },
    "legacy_id": "h2-rhf",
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
      "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
      "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
    },
    "original_metadata_description": {
      "en": "Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation.",
      "ja": "孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Fixed nuclei, singlet restricted HF, one doubly occupied spatial orbital. Original Gaussian integrals and independent PySCF use identical geometries and bases.",
          "ja": "固定核・一重項の制限HF、1空間軌道の二重占有。自作Gaussian積分と別実装PySCFで同じ幾何・基底を使用。"
        },
        "boundaries": {
          "en": "Isolated finite molecule with whole-space Gaussian integrals; no periodic boundary or finite box.",
          "ja": "孤立有限分子、Gaussian関数による全空間積分。周期境界や有限箱を使用しない。"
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
              "ja": "入力ハッシュ"
            },
            "expected": "28bb38cda99ac89fb43e8dd85f3b38126d7684293c14762debe7b5453fa57daf",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_reference_energy_error (definitions/units in reading)",
              "ja": "max_reference_energy_error（定義・単位は解説）"
            },
            "id": "max_reference_energy_error",
            "pointer": "/metrics/max_reference_energy_error",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_scf_commutator (definitions/units in reading)",
              "ja": "max_scf_commutator（定義・単位は解説）"
            },
            "id": "max_scf_commutator",
            "pointer": "/metrics/max_scf_commutator",
            "tolerance": 1e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_orthogonality_error (definitions/units in reading)",
              "ja": "max_orthogonality_error（定義・単位は解説）"
            },
            "id": "max_orthogonality_error",
            "pointer": "/metrics/max_orthogonality_error",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_electron_count_error (definitions/units in reading)",
              "ja": "max_electron_count_error（定義・単位は解説）"
            },
            "id": "max_electron_count_error",
            "pointer": "/metrics/max_electron_count_error",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_energy_consistency_error (definitions/units in reading)",
              "ja": "max_energy_consistency_error（定義・単位は解説）"
            },
            "id": "max_energy_consistency_error",
            "pointer": "/metrics/max_energy_consistency_error",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "max_idempotency_error (definitions/units in reading)",
              "ja": "max_idempotency_error（定義・単位は解説）"
            },
            "id": "max_idempotency_error",
            "pointer": "/metrics/max_idempotency_error",
            "tolerance": 1e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "basis_energy_increase_max (definitions/units in reading)",
              "ja": "basis_energy_increase_max（定義・単位は解説）"
            },
            "id": "basis_energy_increase_max",
            "pointer": "/metrics/basis_energy_increase_max",
            "tolerance": 1e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "last_basis_energy_change_max (definitions/units in reading)",
              "ja": "last_basis_energy_change_max（定義・単位は解説）"
            },
            "id": "last_basis_energy_change_max",
            "pointer": "/metrics/last_basis_energy_change_max",
            "tolerance": 0.001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "last_two_basis_changes_max (definitions/units in reading)",
              "ja": "last_two_basis_changes_max（定義・単位は解説）"
            },
            "id": "last_two_basis_changes_max",
            "pointer": "/metrics/last_two_basis_changes_max",
            "tolerance": 0.001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "scf_tolerance_energy_error_max (definitions/units in reading)",
              "ja": "scf_tolerance_energy_error_max（定義・単位は解説）"
            },
            "id": "scf_tolerance_energy_error_max",
            "pointer": "/metrics/scf_tolerance_energy_error_max",
            "tolerance": 1e-06
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1098/rspa.1950.0036",
            "https://doi.org/10.1103/RevModPhys.23.69",
            "https://doi.org/10.1063/5.0006074"
          ],
          "title": {
            "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
            "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/h2-hf/",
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
          "tests": "python -m pytest -q test_molecular_hf.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "test_molecular_hf.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/requirements.txt"
        },
        "execution_group": "h2-rhf",
        "expected_failures": [],
        "failure_scope": {
          "en": "Iteration limits, singular overlap and invalid inputs fail explicitly. SCF stopping, basis tolerance and physical adequacy remain distinct.",
          "ja": "最大反復・特異な重なり・不適切入力は失敗として扱う。SCF停止と基底公差、物理近似の妥当性を区別する。"
        },
        "id": "h2-rhf",
        "inputs": {
          "path": "inputs.json",
          "sha256": "28bb38cda99ac89fb43e8dd85f3b38126d7684293c14762debe7b5453fa57daf",
          "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/inputs.json"
        },
        "method_ids": [
          "hartree-fock",
          "electronic-bases",
          "scf"
        ],
        "name": {
          "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
          "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "results/result.json",
            "sha256": "6ec4b8f0163b8001f919c2e529144ba5fa38750b5d42e2214ef983ad5c59a465",
            "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/results/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "results/solution.csv",
            "sha256": "cdcfd8c95548cbf7f881acda5a27f3d525c4ff6903a01a615bc9a0ba513399fa",
            "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/results/solution.csv"
          },
          {
            "format": "csv",
            "generated_path": "scf.csv",
            "id": "scf",
            "path": "results/scf.csv",
            "sha256": "944b33e9de0791131c1f97b8d2cd406742e04e2ad5a2a3148f840b4cd4990c43",
            "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/results/scf.csv"
          }
        ],
        "problem_id": "h2-rhf",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/h2-hf/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/h2-hf/"
        },
        "references": [
          {
            "description": {
              "en": "Independent PySCF imports no educational solver. Same-geometry, same-finite-basis RHF, not an exact correlated solution.",
              "ja": "教育用コードをimportしない独立PySCF。同一幾何・同一有限基底のRHFであり、相関を含む厳密解ではありません。"
            },
            "path": "reference-pyscf.json",
            "sha256": "3649493f9aeca86bcfeb058501f724400e97ad8bf4315c163d3230c70a314e72",
            "type": "independent-numerical-reference",
            "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/reference-pyscf.json"
          },
          {
            "description": {
              "en": "Primary formulation/reference publication; review depth stated in reading.",
              "ja": "原法・独立参照の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1098/rspa.1950.0036"
          },
          {
            "description": {
              "en": "Primary formulation/reference publication; review depth stated in reading.",
              "ja": "原法・独立参照の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1103/RevModPhys.23.69"
          },
          {
            "description": {
              "en": "Primary formulation/reference publication; review depth stated in reading.",
              "ja": "原法・独立参照の文献。確認深度は解説に明記。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1063/5.0006074"
          }
        ],
        "release": {
          "archive_directory": "molecular-hf-2026-11-22",
          "download": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/molecular-hf-2026-11-22.zip",
          "family": "molecular-hf",
          "manifest": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/source-manifest.json",
          "manifest_sha256": "ca34057ae326169d84f70974b8f324555482fdd4afe57a69b56efef5c3008df2",
          "sha256": "293988ec209a867491cf8356f12ce5cb8484a51d5c1d444acd5f217062b5ba79",
          "verification": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation.",
          "ja": "孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。"
        },
        "shared_runner_cases": [
          "h2-rhf"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Atomic units: distances in bohr and total energies in hartree. Overlap, electron count and density normalization are specified in inputs/reading.",
          "ja": "原子単位系：核間距離bohr、全エネルギーhartree。重なり行列・電子数・密度行列の規格化は入力と解説に記載。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000054",
      "NMA-S-000011",
      "nma-method-electronic-bases",
      "nma-method-hartree-fock",
      "nma-method-scf"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/19",
        "record_sha256": "4787d27610b0cd0dbbb439f50c86ab8fc2bfc4cf7863c562fe8134d52cf02e3e",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/h2-hf/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/h2-hf/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Fixed nuclei, singlet restricted HF, one doubly occupied spatial orbital. Original Gaussian integrals and independent PySCF use identical geometries and bases.",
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
      "title": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000067"
    },
    "coverage": "Resource metadata for case h2-rhf. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000067.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000067-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Fixed nuclei, singlet restricted HF, one doubly occupied spatial orbital. Original Gaussian integrals and independent PySCF use identical geometries and bases.",
        "keywords": [
          "case",
          "h2-rhf",
          "H₂分子RHF：独立参照・SCF・s型基底拡大",
          "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
          "hartree-fock",
          "electronic-bases",
          "scf",
          "NMA-C-000067"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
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
  "id": "NMA-C-000067",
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
    "h2-rhf",
    "H₂分子RHF：独立参照・SCF・s型基底拡大",
    "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
    "hartree-fock",
    "electronic-bases",
    "scf",
    "NMA-C-000067"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000067",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000054",
      "target_label": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
      "type": "references"
    },
    {
      "target": "NMA-S-000011",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-electronic-bases",
      "target_label": "Electronic-structure basis sets",
      "type": "references"
    },
    {
      "target": "nma-method-hartree-fock",
      "target_label": "Hartree–Fock",
      "type": "references"
    },
    {
      "target": "nma-method-scf",
      "target_label": "Self-consistent field iteration / SCF",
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

# H₂ molecular RHF: independent reference, SCF and s-basis refinement

Metadata record describing an atlas case resource. Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation. Fixed nuclei, singlet restricted HF, one doubly occupied spatial orbital. Original Gaussian integrals and independent PySCF use identical geometries and bases.

## Identity and scope

- Card ID: NMA-C-000067
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/19
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

H₂分子RHF：独立参照・SCF・s型基底拡大

孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000054 — H₂ molecular RHF: independent reference, SCF and s-basis refinement
- NMA-S-000011 — Shared numerical-methods package
- nma-method-electronic-bases — Electronic-structure basis sets
- nma-method-hartree-fock — Hartree–Fock
- nma-method-scf — Self-consistent field iteration / SCF
