---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.",
      "ja": "孤立した1電子のH・He⁺について、1s・2s・2p・3dのエネルギーと動径軌道を解析解と比較します。多電子原子や分子の直接解法ではありません。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000076",
      "kind": "case",
      "legacy_ids": [
        "hydrogenic-atoms"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000076/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "37e5958f5f4a89c08c391314651792d9bab429d5527c60d207c5a5d89d045d69"
            },
            {
              "path": "code/quantum-atoms/2026-11-21/inputs.json",
              "role": "input",
              "sha256": "8680ad9e5b04b5689b52849c71d849ddb98f9ecc9bea851a0f09d2ee2fcc6237"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000076/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "9339296607de28739dd6be40247b3ec2ddb389c84c08e5b7432f2910abcce41f"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000076/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000076/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "a974fbdbaee9743b0a72a800c632330e3391b25c64d977949d81b9b42bebf99e"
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
            "en": "Hydrogenic atoms: analytic references and grid refinement",
            "ja": "水素型原子：解析解と格子収束"
          },
          "problem_refs": [
            "NMA-P-000064@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000015@00"
          ]
        }
      ]
    },
    "legacy_id": "hydrogenic-atoms",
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
      "en": "Hydrogenic atoms: analytic references and grid refinement",
      "ja": "水素型原子：解析解と格子収束"
    },
    "original_metadata_description": {
      "en": "Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.",
      "ja": "孤立した1電子のH・He⁺について、1s・2s・2p・3dのエネルギーと動径軌道を解析解と比較します。多電子原子や分子の直接解法ではありません。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.",
          "ja": "非相対論・無限質量の点核。核電荷Z=1,2。縮約動径軌道を一様格子の2次中心差分で離散化。"
        },
        "boundaries": {
          "en": "Isolated boundaries, u(0)=u(r_max)=0. Main domain r_max=60 bohr; hydrogen 1s has a separate box-truncation study.",
          "ja": "孤立系、u(0)=u(r_max)=0。主計算r_max=60 bohr。H 1sの領域打切り依存は別に検査。"
        },
        "checks": [
          {
            "comparison": "abs_difference",
            "description": {
              "en": "Reduced-orbital normalization",
              "ja": "動径軌道の規格化"
            },
            "expected": 1,
            "field": "norm",
            "id": "normalization",
            "pointer": "/hydrogenic/refinement",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "All eigenpair residuals",
              "ja": "全固有値問題の残差"
            },
            "field": "eigen_residual",
            "id": "eigen-residual",
            "pointer": "/hydrogenic/refinement",
            "tolerance": 1e-07,
            "units": "hartree"
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Finest-grid analytic energy errors",
              "ja": "最細格子の解析解との差"
            },
            "field": "energy_error",
            "id": "analytic-energy-fine-grid",
            "pointer": "/hydrogenic/refinement",
            "tolerance": 0.00021,
            "units": "hartree",
            "where": {
              "dr": 0.01
            }
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Energy-error reduction under refinement",
              "ja": "格子細分による誤差低減"
            },
            "expected": true,
            "id": "energy-refinement",
            "pointer": "/checks/hydrogenic_exact_energy_errors_reduce"
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1002/andp.19263840404"
          ],
          "title": {
            "en": "Hydrogenic atoms: analytic references and grid refinement",
            "ja": "水素型原子：解析解と格子収束"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#hydrogenic-atoms-en",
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
        "expected_failures": [],
        "id": "hydrogenic-atoms",
        "inputs": {
          "path": "inputs.json",
          "sha256": "8680ad9e5b04b5689b52849c71d849ddb98f9ecc9bea851a0f09d2ee2fcc6237",
          "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json"
        },
        "method_ids": [
          "schrodinger"
        ],
        "name": {
          "en": "Hydrogenic atoms: analytic references and grid refinement",
          "ja": "水素型原子：解析解と格子収束"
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
            "generated_path": "profiles/hydrogenic-z1-n1-l0.csv",
            "id": "hydrogenic-z1-n1-l0",
            "path": "results/profiles/hydrogenic-z1-n1-l0.csv",
            "sha256": "b00c67ed623bbd98d3ea29feed6ac89446f54d17cfd6a2ef97d9be46eb2d4cff",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n1-l0.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z1-n2-l0.csv",
            "id": "hydrogenic-z1-n2-l0",
            "path": "results/profiles/hydrogenic-z1-n2-l0.csv",
            "sha256": "ca41c51afb53299779ac47de455ce12238e57e59bb77a885776960a6b3f7429f",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n2-l0.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z1-n2-l1.csv",
            "id": "hydrogenic-z1-n2-l1",
            "path": "results/profiles/hydrogenic-z1-n2-l1.csv",
            "sha256": "506ce166c04e8b752b39a4d213a5ba27225c611e632056c37b98e214ff13b4ef",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n2-l1.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z1-n3-l2.csv",
            "id": "hydrogenic-z1-n3-l2",
            "path": "results/profiles/hydrogenic-z1-n3-l2.csv",
            "sha256": "834d641826f32f21dde2b7cee1985845c29489a5cee1c80d8f925fbabe8a9d77",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n3-l2.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z2-n1-l0.csv",
            "id": "hydrogenic-z2-n1-l0",
            "path": "results/profiles/hydrogenic-z2-n1-l0.csv",
            "sha256": "7237ffefc37504bab5050a6c35f84b9b1284b2e1ecde9001e684319148a1e82c",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n1-l0.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z2-n2-l0.csv",
            "id": "hydrogenic-z2-n2-l0",
            "path": "results/profiles/hydrogenic-z2-n2-l0.csv",
            "sha256": "325acf636fee554d4dca765d8d824f46df5291c016261efccd28f328b19734ce",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n2-l0.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z2-n2-l1.csv",
            "id": "hydrogenic-z2-n2-l1",
            "path": "results/profiles/hydrogenic-z2-n2-l1.csv",
            "sha256": "c15d122c7dd9363296a77e61a987db71e823910705825ae7748ac325d1c4f066",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n2-l1.csv"
          },
          {
            "format": "csv",
            "generated_path": "profiles/hydrogenic-z2-n3-l2.csv",
            "id": "hydrogenic-z2-n3-l2",
            "path": "results/profiles/hydrogenic-z2-n3-l2.csv",
            "sha256": "0b3c44b4035123ba7c385a8137b98bffba50e45e62f8b646e393c027a80d0ab6",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n3-l2.csv"
          }
        ],
        "problem_id": "hydrogenic-atoms",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/#hydrogenic"
        },
        "references": [
          {
            "description": {
              "en": "E_n=−Z²/(2n²) and Laguerre radial solutions, separating finite-grid and finite-box error.",
              "ja": "E_n=−Z²/(2n²)とLaguerre動径解。有限格子の誤差と箱の誤差を分ける。"
            },
            "type": "analytic",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic"
          },
          {
            "description": {
              "en": "Original method publication: Schrödinger, E. (1926), Quantisierung als Eigenwertproblem",
              "ja": "原法の文献：Schrödinger, E. (1926), Quantisierung als Eigenwertproblem"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1002/andp.19263840404"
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
          "en": "Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.",
          "ja": "孤立した1電子のH・He⁺について、1s・2s・2p・3dのエネルギーと動径軌道を解析解と比較します。多電子原子や分子の直接解法ではありません。"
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
      "NMA-P-000064",
      "NMA-S-000015",
      "nma-method-schrodinger"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/1",
        "record_sha256": "bdd84fb71cfb08f5c5d1bb25756f0c92ee846efd7c8751e174dae40bb0d8d96e",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/#hydrogenic"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.",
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
      "title": "Hydrogenic atoms: analytic references and grid refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000076"
    },
    "coverage": "Resource metadata for case hydrogenic-atoms. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000076.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000076-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.",
        "keywords": [
          "case",
          "hydrogenic-atoms",
          "水素型原子：解析解と格子収束",
          "Hydrogenic atoms: analytic references and grid refinement",
          "schrodinger",
          "NMA-C-000076"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Hydrogenic atoms: analytic references and grid refinement",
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
  "id": "NMA-C-000076",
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
    "hydrogenic-atoms",
    "水素型原子：解析解と格子収束",
    "Hydrogenic atoms: analytic references and grid refinement",
    "schrodinger",
    "NMA-C-000076"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Hydrogenic atoms: analytic references and grid refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000076",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000064",
      "target_label": "Hydrogenic radial eigenproblems",
      "type": "references"
    },
    {
      "target": "NMA-S-000015",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-schrodinger",
      "target_label": "Schrodinger eigenproblems",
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

# Hydrogenic atoms: analytic references and grid refinement

Metadata record describing an atlas case resource. Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver. Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.

## Identity and scope

- Card ID: NMA-C-000076
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/1
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

水素型原子：解析解と格子収束

孤立した1電子のH・He⁺について、1s・2s・2p・3dのエネルギーと動径軌道を解析解と比較します。多電子原子や分子の直接解法ではありません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000064 — Hydrogenic radial eigenproblems
- NMA-S-000015 — Shared numerical-methods package
- nma-method-schrodinger — Schrodinger eigenproblems
