---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems. Nonrelativistic infinite-mass point nucleus, two electrons doubly occupying a single 1s spatial orbital. Second-order central differences and linear density mixing. Local HF exchange reduction is specific to this two-electron problem.",
      "ja": "Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000072",
      "kind": "case",
      "legacy_ids": [
        "helium-ground-state"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000072/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "da9d45dbf6e308e8a370f9a99608e2af88b0582cd06715e3da1c06aaa11b9a39"
            },
            {
              "path": "code/quantum-atoms/2026-11-21/inputs.json",
              "role": "input",
              "sha256": "8680ad9e5b04b5689b52849c71d849ddb98f9ecc9bea851a0f09d2ee2fcc6237"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000072/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "2855239113d3b24775b5ab946479f6671e2ffd2c55ced74961fce967ba4158ce"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000072/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "e83745bdea78f01ae5c222496eb327e3e8b946bfeb9c27eda4e6cc4140f4b2f9"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000072/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "92f575b18c53222d274bd8bcb75f2e89f3bb64fb82daa16c1e9ac07b08977757"
            },
            {
              "path": "code/quantum-atoms/2026-11-21/reference-pyscf.json",
              "role": "reference",
              "sha256": "0fcf5800a54f5429e258e304d58c43214d20f22703625e76d703639ea79c36d9"
            },
            {
              "path": "code/quantum-atoms/2026-11-21/results/results.json",
              "role": "saved-result",
              "sha256": "953896b55df923dcbf13ced8fdb60b699918597cded8e986807b241f1192e739"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Helium: closed-shell HF and exchange-only LDA",
            "ja": "He：閉殻HF・交換のみLDA"
          },
          "problem_refs": [
            "NMA-P-000060@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000015@00"
          ]
        }
      ]
    },
    "legacy_id": "helium-ground-state",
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
      "en": "Helium: closed-shell HF and exchange-only LDA",
      "ja": "He：閉殻HF・交換のみLDA"
    },
    "original_metadata_description": {
      "en": "Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.",
      "ja": "Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Nonrelativistic infinite-mass point nucleus, two electrons doubly occupying a single 1s spatial orbital. Second-order central differences and linear density mixing. Local HF exchange reduction is specific to this two-electron problem.",
          "ja": "非相対論・無限質量の点核、2電子が単一1s空間軌道を二重占有。2次中心差分と線形密度混合。HF交換の局所還元はこの2電子問題に限定。"
        },
        "boundaries": {
          "en": "Spherical isolated system, u(0)=u(r_max)=0. Main domain r_max=16 bohr; mesh and box truncation are studied separately.",
          "ja": "球対称の孤立系、u(0)=u(r_max)=0。主計算r_max=16 bohr。格子幅と領域打切りを別々に検査。"
        },
        "checks": [
          {
            "comparison": "equals",
            "description": {
              "en": "SCF convergence on every mesh",
              "ja": "全格子のSCF収束"
            },
            "expected": true,
            "field": "converged",
            "id": "scf-convergence",
            "pointer": "/helium/refinement"
          },
          {
            "comparison": "abs_difference",
            "description": {
              "en": "Electron number",
              "ja": "電子数"
            },
            "expected": 2,
            "field": "electron_count",
            "id": "electron-count",
            "pointer": "/helium/refinement",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Input-output density L1 residual",
              "ja": "入力出力密度のL1残差"
            },
            "field": "density_residual",
            "id": "density-residual",
            "pointer": "/helium/refinement",
            "tolerance": 1e-09
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Output-density orbital residual",
              "ja": "出力密度での軌道残差"
            },
            "field": "orbital_residual",
            "id": "orbital-residual",
            "pointer": "/helium/refinement",
            "tolerance": 1e-07,
            "units": "hartree"
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Energy-accounting identity error",
              "ja": "エネルギー恒等式の誤差"
            },
            "field": "energy_identity_error",
            "id": "energy-identity",
            "pointer": "/helium/refinement",
            "tolerance": 1e-10,
            "units": "hartree"
          },
          {
            "comparison": "absolute_maximum",
            "description": {
              "en": "h²-extrapolated difference from independent references, not a certified bound",
              "ja": "h²外挿と独立参照の差（誤差の保証ではない）"
            },
            "field": "extrapolated_reference_difference",
            "id": "independent-energy",
            "pointer": "/helium/independent_comparison",
            "tolerance": 1e-08,
            "units": "hartree"
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Density L1 difference from independent references",
              "ja": "独立参照との密度L1差"
            },
            "field": "radial_density_l1_difference",
            "id": "independent-density",
            "pointer": "/helium/independent_comparison",
            "tolerance": 5e-05
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1103/RevModPhys.23.69",
            "https://doi.org/10.1103/PhysRev.140.A1133",
            "https://doi.org/10.1017/S0305004100016108"
          ],
          "title": {
            "en": "Helium: closed-shell HF and exchange-only LDA",
            "ja": "He：閉殻HF・交換のみLDA"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#helium-ground-state-en",
          "version": "2026-11-21"
        },
        "commands": {
          "install": "python -m pip install -r requirements-dev.txt",
          "run": "python run.py --input inputs.json --reference reference-pyscf.json --output output --figures",
          "run_argv": [
            "python",
            "run.py",
            "--input",
            "inputs.json",
            "--reference",
            "reference-pyscf.json",
            "--output",
            "{output}",
            "--figures"
          ],
          "tests": "python -m pytest -q",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/requirements.txt",
          "plotting": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/requirements-dev.txt",
          "testing": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/requirements-dev.txt"
        },
        "execution_group": "quantum-atoms",
        "expected_failures": [
          {
            "comparison": "equals",
            "description": {
              "en": "One iteration is reported as unconverged",
              "ja": "最大1反復は未収束と判定"
            },
            "expected": false,
            "field": "converged",
            "id": "iteration-limit-is-failure",
            "pointer": "/helium/expected_nonconvergence"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Save termination reason",
              "ja": "終了理由を保存"
            },
            "expected": "max_iterations",
            "field": "reason",
            "id": "failure-reason",
            "pointer": "/helium/expected_nonconvergence"
          }
        ],
        "id": "helium-ground-state",
        "inputs": {
          "path": "inputs.json",
          "sha256": "8680ad9e5b04b5689b52849c71d849ddb98f9ecc9bea851a0f09d2ee2fcc6237",
          "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json"
        },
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
        "outputs": [
          {
            "format": "json",
            "generated_path": "results.json",
            "id": "results",
            "path": "results/results.json",
            "sha256": "953896b55df923dcbf13ced8fdb60b699918597cded8e986807b241f1192e739",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/results.json"
          },
          {
            "format": "csv",
            "generated_path": "profiles/helium-hf.csv",
            "id": "helium-hf",
            "path": "results/profiles/helium-hf.csv",
            "sha256": "d06863e6b740b53cce7cd85ff05f915f68a2e8e42838e59538c5d63d3382d176",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/helium-hf.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/helium-lda_x.csv",
            "id": "helium-lda_x",
            "path": "results/profiles/helium-lda_x.csv",
            "sha256": "4d48d7640e370ef764d6bbf6548e49c17a476d1a41397e7991f2903077f4f4eb",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/helium-lda_x.csv"
          }
        ],
        "problem_id": "helium-ground-state",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#helium",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/#helium"
        },
        "references": [
          {
            "description": {
              "en": "PySCF 2.11.0 / Libxc finite-Gaussian references. Distinguish extrapolation, finite-grid values and references. Regenerating the independent reference is outside this measured runner.",
              "ja": "PySCF 2.11.0 / LibxcのGaussian基底参照。外挿値・有限格子値・参照を区別。参照scriptの再実行は今回の共通runnerの測定に含まない。"
            },
            "path": "reference-pyscf.json",
            "sha256": "0fcf5800a54f5429e258e304d58c43214d20f22703625e76d703639ea79c36d9",
            "type": "independently-computed-finite-basis",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/reference-pyscf.json"
          },
          {
            "description": {
              "en": "Original method publication: Roothaan, C. C. J. (1951), New Developments in Molecular Orbital Theory",
              "ja": "原法の文献：Roothaan, C. C. J. (1951), New Developments in Molecular Orbital Theory"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1103/RevModPhys.23.69"
          },
          {
            "description": {
              "en": "Original method publication: Kohn, W.; Sham, L. J. (1965), Self-Consistent Equations Including Exchange and Correlation Effects",
              "ja": "原法の文献：Kohn, W.; Sham, L. J. (1965), Self-Consistent Equations Including Exchange and Correlation Effects"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1103/PhysRev.140.A1133"
          },
          {
            "description": {
              "en": "Original method publication: Dirac, P. A. M. (1930), Note on Exchange Phenomena in the Thomas Atom",
              "ja": "原法の文献：Dirac, P. A. M. (1930), Note on Exchange Phenomena in the Thomas Atom"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1017/S0305004100016108"
          }
        ],
        "release": {
          "archive_directory": "quantum-atoms-2026-11-21",
          "download": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/quantum-atoms-2026-11-21.zip",
          "family": "quantum-atoms",
          "manifest": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/source-manifest.json",
          "manifest_sha256": "c6d22b507028150eb09699fc0103d958e04764d1af9f98692f18ae111357d546",
          "sha256": "f81c61b854e68b9750d960a17a133ee9a00ae7bd0c3ee268263caee626cf44c9",
          "verification": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/verification.json",
          "version": "2026-11-21"
        },
        "scope": {
          "en": "Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.",
          "ja": "Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。"
        },
        "shared_runner_cases": [
          "hydrogenic-atoms",
          "helium-ground-state"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Atomic units: energy in hartree, distance in bohr.",
          "ja": "原子単位系：エネルギーhartree、距離bohr。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000060",
      "NMA-S-000015",
      "nma-method-hartree-fock",
      "nma-method-hartree-poisson",
      "nma-method-kohn-sham-dft",
      "nma-method-scf",
      "nma-method-xc-functionals"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/2",
        "record_sha256": "6be2ba6dadf3925bfdd51c843ff9878aad7098f6c9bae801b6318680af788918",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#helium",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/#helium"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems. Nonrelativistic infinite-mass point nucleus, two electrons doubly occupying a single 1s spatial orbital. Second-order central differences and linear density mixing. Local HF exchange reduction is specific to this two-electron problem.",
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
      "title": "Helium: closed-shell HF and exchange-only LDA",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000072"
    },
    "coverage": "Resource metadata for case helium-ground-state. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000072.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000072-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems. Nonrelativistic infinite-mass point nucleus, two electrons doubly occupying a single 1s spatial orbital. Second-order central differences and linear density mixing. Local HF exchange reduction is specific to this two-electron problem.",
        "keywords": [
          "case",
          "helium-ground-state",
          "He：閉殻HF・交換のみLDA",
          "Helium: closed-shell HF and exchange-only LDA",
          "hartree-fock",
          "kohn-sham-dft",
          "scf",
          "hartree-poisson",
          "xc-functionals",
          "NMA-C-000072"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Helium: closed-shell HF and exchange-only LDA",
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
  "id": "NMA-C-000072",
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
    "helium-ground-state",
    "He：閉殻HF・交換のみLDA",
    "Helium: closed-shell HF and exchange-only LDA",
    "hartree-fock",
    "kohn-sham-dft",
    "scf",
    "hartree-poisson",
    "xc-functionals",
    "NMA-C-000072"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Helium: closed-shell HF and exchange-only LDA",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000072",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000060",
      "target_label": "Helium ground state: closed-shell HF and exchange-only LDA",
      "type": "references"
    },
    {
      "target": "NMA-S-000015",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-hartree-fock",
      "target_label": "Hartree–Fock",
      "type": "references"
    },
    {
      "target": "nma-method-hartree-poisson",
      "target_label": "Coulomb and Hartree potentials",
      "type": "references"
    },
    {
      "target": "nma-method-kohn-sham-dft",
      "target_label": "Kohn–Sham density functional theory / DFT",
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

# Helium: closed-shell HF and exchange-only LDA

Metadata record describing an atlas case resource. Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems. Nonrelativistic infinite-mass point nucleus, two electrons doubly occupying a single 1s spatial orbital. Second-order central differences and linear density mixing. Local HF exchange reduction is specific to this two-electron problem.

## Identity and scope

- Card ID: NMA-C-000072
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/2
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

He：閉殻HF・交換のみLDA

Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000060 — Helium ground state: closed-shell HF and exchange-only LDA
- NMA-S-000015 — Shared numerical-methods package
- nma-method-hartree-fock — Hartree–Fock
- nma-method-hartree-poisson — Coulomb and Hartree potentials
- nma-method-kohn-sham-dft — Kohn–Sham density functional theory / DFT
- nma-method-scf — Self-consistent field iteration / SCF
- nma-method-xc-functionals — LDA, GGA and hybrid functionals
