---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields. Three-dimensional periodic cube L=1, G=1, 24³ mesh and positive masses summing to one. All positions/masses are stored explicitly; no runtime random generation. Continuum-k² FFT inversion with matched CIC assignment/interpolation.",
      "ja": "入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000113",
      "kind": "case",
      "legacy_ids": [
        "periodic-particles"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000113/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "65e88b4a64b465e4d359f22329a6721832b3fc691242fbb77ab0f5a42ad59ff0"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/periodic-particles.json",
              "role": "input",
              "sha256": "9b44288285eb833f8132411dc681ebee4272ff1f6ee041c2a5a35004645c8b9b"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000113/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "57d7f1cffdac0bdc8e3b6d21d9ae565cdd2aee461c0178fc326c3940548c8c83"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000113/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000113/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "46f6a0ac2d72dfba302fe5fd4538aad9b4292bb6a3bcfe6c617a18d8163daf81"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/periodic-particles.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "ff0bb87f715ad1223e21e0c7558de0dd5d76aba33111688368e883ab8a25c8bd"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/periodic-particles/result.json",
              "role": "reference",
              "sha256": "e15a8f7febd524587d0904449f91f5b573c0fe3d59a027728ed3bcfac943a4d9"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/periodic-particles/result.json",
              "role": "saved-result",
              "sha256": "e15a8f7febd524587d0904449f91f5b573c0fe3d59a027728ed3bcfac943a4d9"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Periodic PM particles: mass, internal force and mesh field",
            "ja": "周期PM粒子群：質量・内力・格子場"
          },
          "problem_refs": [
            "NMA-P-000110@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "periodic-particles",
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
      "en": "Periodic PM particles: mass, internal force and mesh field",
      "ja": "周期PM粒子群：質量・内力・格子場"
    },
    "original_metadata_description": {
      "en": "Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.",
      "ja": "入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Three-dimensional periodic cube L=1, G=1, 24³ mesh and positive masses summing to one. All positions/masses are stored explicitly; no runtime random generation. Continuum-k² FFT inversion with matched CIC assignment/interpolation.",
          "ja": "3次元立方周期箱L=1、G=1、24³格子、正の質量で総和1。座標・質量は全値を入力に保存し、実行時の乱数生成はない。連続k²のFFT逆演算と同じCIC配置・補間を用いる。"
        },
        "boundaries": {
          "en": "Periodic in all three axes: Laplacian(phi)=4*pi*G*(rho-mean(rho)), phi_hat(0)=0. Existing implementation zeros the unpaired Nyquist derivative mode along each even-grid axis. This differs from isolated direct-sum boundaries.",
          "ja": "3方向周期。∇²φ=4πG(ρ−〈ρ〉)、φ̂(0)=0。偶数格子の各微分軸のNyquist成分を0にする既存実装。孤立境界の直接和とは異なる。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Total mass deposited onto the CIC mesh.",
              "ja": "CIC格子へ沈着した総質量。"
            },
            "id": "mass",
            "pointer": "/metrics/mass_relative_error",
            "tolerance": 1e-13
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Normalize net internal force by the sum of force magnitudes; separate from particle-force accuracy.",
              "ja": "質量重み付き内力和を力の大きさの総和で規格化。粒子力の精度とは別。"
            },
            "id": "internal-force",
            "pointer": "/metrics/internal_net_force_relative",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Single-particle self-acceleration with matched CIC assignment/interpolation.",
              "ja": "同じCIC配置・補間を使う単粒子の自己加速度。"
            },
            "id": "self-force",
            "pointer": "/metrics/single_particle_self_acceleration",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Acceleration is invariant under integer-box translations.",
              "ja": "整数箱長の移動で粒子加速度が不変。"
            },
            "id": "periodic-wrap-force",
            "pointer": "/metrics/periodic_shift_acceleration_max_error",
            "tolerance": 1e-11
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Relative deposited-density difference under integer-box translations.",
              "ja": "整数箱長移動による沈着密度の相対差。"
            },
            "id": "periodic-wrap-density",
            "pointer": "/metrics/periodic_shift_density_relative_error",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Zero-mean periodic potential gauge.",
              "ja": "周期ポテンシャルの平均0の規約。"
            },
            "id": "gauge",
            "pointer": "/metrics/potential_mean_absolute",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare a separate sinusoidal density with its analytic mesh potential.",
              "ja": "別に与えた正弦密度の解析的格子ポテンシャルと比較。"
            },
            "id": "analytic-mesh-potential",
            "pointer": "/metrics/manufactured_potential_max_error",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare the same sinusoidal density with its analytic mesh acceleration.",
              "ja": "同じ正弦密度の解析的格子加速度と比較。"
            },
            "id": "analytic-mesh-force",
            "pointer": "/metrics/manufactured_acceleration_max_error",
            "tolerance": 1e-12
          },
          {
            "comparison": "all_true",
            "description": {
              "en": "All numerical acceptance flags",
              "ja": "全数値条件の判定"
            },
            "id": "all-criteria",
            "pointer": "/checks"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "SHA-256 of the executed fixed input",
              "ja": "実行した固定入力のSHA-256"
            },
            "expected": "9b44288285eb833f8132411dc681ebee4272ff1f6ee041c2a5a35004645c8b9b",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Acceptance conditions in the input passed",
              "ja": "入力に記載した条件の合格"
            },
            "expected": true,
            "id": "case-passed",
            "pointer": "/passed"
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1016/0021-9991(74)90044-8"
          ],
          "title": {
            "en": "Periodic PM particles: mass, internal force and mesh field",
            "ja": "周期PM粒子群：質量・内力・格子場"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#periodic-particles-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/periodic-particles.json --output output-periodic-particles",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/periodic-particles.json",
            "--output",
            "{output}"
          ],
          "tests": "python -m pytest -q tests/test_recipes.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "tests/test_recipes.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt",
          "plotting": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt"
        },
        "execution_group": "periodic-particles",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject nonpositive masses, nonfinite inputs, G!=1, invalid grids/sinusoidal modes and noninteger box shifts. Mass/net-force/self-force consistency alone does not establish individual particle-force accuracy. No periodic pair-sum reference, short-range correction, Ewald/P3M/PME/SPME or particle evolution.",
          "ja": "非正質量、非有限入力、G≠1、不適切な格子・正弦モード、非整数箱長移動を拒否。質量・内力和・自己力の一致だけでは個々の粒子力の精度を保証しない。周期直接和、短距離補正、Ewald・P3M・PME・SPME、粒子時間発展は実装しない。"
        },
        "id": "periodic-particles",
        "inputs": {
          "path": "recipes/periodic-particles.json",
          "sha256": "9b44288285eb833f8132411dc681ebee4272ff1f6ee041c2a5a35004645c8b9b",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/periodic-particles.json"
        },
        "method_ids": [
          "cic",
          "pm"
        ],
        "name": {
          "en": "Periodic PM particles: mass, internal force and mesh field",
          "ja": "周期PM粒子群：質量・内力・格子場"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/periodic-particles/result.json",
            "sha256": "e15a8f7febd524587d0904449f91f5b573c0fe3d59a027728ed3bcfac943a4d9",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/periodic-particles/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/periodic-particles/solution.csv",
            "sha256": "ebb449ec0854f8227004b5c8bf3d2ebcdcbb21b86eb8a833312b35f3226d13a1",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/periodic-particles/solution.csv"
          }
        ],
        "problem_id": "periodic-particles",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-gravity/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-gravity/"
        },
        "reference_notes": {
          "en": "CSV stores each particle's coordinates, mass, acceleration and force. Independent sinusoidal-field diagnostics are JSON metrics. No mesh refinement is misrepresented as analytic particle-force error.",
          "ja": "CSVは粒子ごとの座標・質量・加速度・力。正弦密度の独立解析場検査はJSONの集計値に保存。PM格子細分化を粒子力の解析誤差として誤表示しない。"
        },
        "reference_type": "analytic-mesh-solution",
        "references": [
          {
            "description": {
              "en": "CSV stores each particle's coordinates, mass, acceleration and force. Independent sinusoidal-field diagnostics are JSON metrics. No mesh refinement is misrepresented as analytic particle-force error.",
              "ja": "CSVは粒子ごとの座標・質量・加速度・力。正弦密度の独立解析場検査はJSONの集計値に保存。PM格子細分化を粒子力の解析誤差として誤表示しない。"
            },
            "type": "analytic-mesh-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/periodic-particles/result.json"
          },
          {
            "description": {
              "en": "For separate rho=rho0+A*cos(k*x), phi=-4*pi*G*A*cos(k*x)/k² and ax=-4*pi*G*A*sin(k*x)/k. Not an exact periodic particle-force reference.",
              "ja": "別入力密度ρ=ρ₀+A cos(kx)に対するφ=−4πGA cos(kx)/k²、a_x=−4πGA sin(kx)/k。粒子群の厳密な周期力参照ではない。"
            },
            "type": "analytic-mesh-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-gravity/"
          },
          {
            "description": {
              "en": "Existing PM-method reference; this recipe explicitly fixes its CIC–FFT formulation, boundaries and check scope.",
              "ja": "既存PM項目の文献。今回のCIC–FFT方式・境界・検査範囲は入力と実装に明示。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/0021-9991(74)90044-8"
          }
        ],
        "release": {
          "archive_directory": "atlas-code-2026-11-22",
          "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
          "family": "numerical-methods-atlas",
          "manifest": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/source-manifest.json",
          "manifest_sha256": "386b12c0b88cfd27ac9921d7b00d34e72bee3c0ae43b11eb174b01528a6195f8",
          "sha256": "15c8c9c26cebc37b1e0c2923f91db456f8c9d157a48618f154f4b9bb39010fd7",
          "verification": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.",
          "ja": "入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。"
        },
        "shared_runner_cases": [
          "periodic-particles"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Reference length L=1, mass M=1 and G=1. Density: M/L³; potential: GM/L; acceleration: GM/L²; force: GM²/L².",
          "ja": "基準長L=1、総質量M=1、G=1。密度はM/L³、ポテンシャルはGM/L、加速度はGM/L²、力はGM²/L²。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000110",
      "NMA-S-000012",
      "nma-method-cic",
      "nma-method-pm"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/12",
        "record_sha256": "67cd71aed228afce321e379227968dcf063b91723f8ce7701e27e35a22dd7282",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-gravity/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-gravity/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields. Three-dimensional periodic cube L=1, G=1, 24³ mesh and positive masses summing to one. All positions/masses are stored explicitly; no runtime random generation. Continuum-k² FFT inversion with matched CIC assignment/interpolation.",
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
      "title": "Periodic PM particles: mass, internal force and mesh field",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000113"
    },
    "coverage": "Resource metadata for case periodic-particles. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000113.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000113-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields. Three-dimensional periodic cube L=1, G=1, 24³ mesh and positive masses summing to one. All positions/masses are stored explicitly; no runtime random generation. Continuum-k² FFT inversion with matched CIC assignment/interpolation.",
        "keywords": [
          "case",
          "periodic-particles",
          "周期PM粒子群：質量・内力・格子場",
          "Periodic PM particles: mass, internal force and mesh field",
          "cic",
          "pm",
          "NMA-C-000113"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic PM particles: mass, internal force and mesh field",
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
  "id": "NMA-C-000113",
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
    "periodic-particles",
    "周期PM粒子群：質量・内力・格子場",
    "Periodic PM particles: mass, internal force and mesh field",
    "cic",
    "pm",
    "NMA-C-000113"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic PM particles: mass, internal force and mesh field",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000113",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000110",
      "target_label": "Periodic PM particle mass and internal force",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-cic",
      "target_label": "Cloud-in-cell assignment and interpolation",
      "type": "references"
    },
    {
      "target": "nma-method-pm",
      "target_label": "FFT particle–mesh forces",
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

# Periodic PM particles: mass, internal force and mesh field

Metadata record describing an atlas case resource. Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields. Three-dimensional periodic cube L=1, G=1, 24³ mesh and positive masses summing to one. All positions/masses are stored explicitly; no runtime random generation. Continuum-k² FFT inversion with matched CIC assignment/interpolation.

## Identity and scope

- Card ID: NMA-C-000113
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/12
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

周期PM粒子群：質量・内力・格子場

入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000110 — Periodic PM particle mass and internal force
- NMA-S-000012 — Shared numerical-methods package
- nma-method-cic — Cloud-in-cell assignment and interpolation
- nma-method-pm — FFT particle–mesh forces
