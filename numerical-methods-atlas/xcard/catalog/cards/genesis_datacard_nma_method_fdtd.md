---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Fixed-input Yee FDTD checks for vacuum, Fresnel interfaces, PML and 1D lossy/Lorentz slabs. Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope. Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope. Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope. Educational Yee FDTD: retained vacuum/Fresnel/s-p/PML examples plus r6 1D normal-incidence Ohmic and passive Lorentz slabs. Spectral references, R/T, direct dissipation, material storage, modified/physical budgets and space/time refinement are separate checks. Not blanket validation of general dispersion, multiple resonances, oblique dispersive incidence, dispersive PML or general 2D/3D. Additional fixed examples: This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials. Additional fixed examples: This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed. Additional fixed examples: The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
      "ja": "Yee FDTDの真空・Fresnel界面・PMLと一次元の損失・Lorentz分散板を固定入力で検証。 追加固定例：2D誘電体円柱のMie散乱幅。条件と検証範囲は各配布版で確認してください。 追加固定例：Lorentz分散板へのs/p斜め入射。条件と検証範囲は各配布版で確認してください。 追加固定例：分散媒質の浅い入射角と長時間PML。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "fdtd",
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
      "en": "Yee finite-difference time-domain method",
      "ja": "Yee FDTD"
    },
    "original_metadata_description": {
      "en": "Fixed-input Yee FDTD checks for vacuum, Fresnel interfaces, PML and 1D lossy/Lorentz slabs. Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope. Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope. Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope.",
      "ja": "Yee FDTDの真空・Fresnel界面・PMLと一次元の損失・Lorentz分散板を固定入力で検証。 追加固定例：2D誘電体円柱のMie散乱幅。条件と検証範囲は各配布版で確認してください。 追加固定例：Lorentz分散板へのs/p斜め入射。条件と検証範囲は各配布版で確認してください。 追加固定例：分散媒質の浅い入射角と長時間PML。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "FDTD法",
          "finite difference time domain",
          "有限差分時間領域法",
          "Yee法"
        ],
        "assumptions": [
          "New r6: linear isotropic passive nonmagnetic finite slabs in vacuum, 1D normal incidence, one Lorentz resonance or Ohmic conduction. Earlier TMz/TEz cases retained."
        ],
        "assumptions_ja": [
          "第6版は線形・等方・受動・非磁性板、真空中の一次元垂直入射、単一Lorentz共鳴または導電損失。旧TMz/TEz例も保持。"
        ],
        "boundary_conditions": "New r6: distant PEC caps, no PML, aligned half-volume slab interfaces and vacuum monitors. Earlier periodic/PEC and PML examples retained.",
        "boundary_conditions_ja": "第6版は遠方PEC外端、PMLなし、半体積平均の整合界面と真空モニター。旧周期/PEC・PML例を保持。",
        "code_modules": [],
        "depth_additional_releases": [
          {
            "case_ids": [
              "lorentz-oblique-sp"
            ],
            "edition": "2026-11-24-r2",
            "group": "maxwell-lorentz"
          },
          {
            "case_ids": [
              "dispersive-grazing-pml"
            ],
            "edition": "2026-11-24-r2",
            "group": "maxwell-grazing"
          }
        ],
        "depth_release": {
          "case_ids": [
            "cylinder-mie2d"
          ],
          "edition": "2026-11-24-r2",
          "group": "maxwell-cylinder"
        },
        "fdtd_release": {
          "archive": "fdtd-2026-11-22-r6.zip",
          "base": "/code/fdtd/2026-11-22-r6/",
          "cases": [
            "periodic-wave",
            "pec-cavity",
            "dielectric-interface",
            "pml-pulse",
            "pml-corners",
            "dielectric-oblique",
            "p-polarization",
            "loss-dispersion"
          ],
          "edition": "2026-11-22-r6",
          "manifest": "source-manifest.json",
          "verification": "verification.json"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "fdtd",
        "limitations": {
          "en": "Educational Yee FDTD: retained vacuum/Fresnel/s-p/PML examples plus r6 1D normal-incidence Ohmic and passive Lorentz slabs. Spectral references, R/T, direct dissipation, material storage, modified/physical budgets and space/time refinement are separate checks. Not blanket validation of general dispersion, multiple resonances, oblique dispersive incidence, dispersive PML or general 2D/3D. Additional fixed examples: This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials. Additional fixed examples: This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed. Additional fixed examples: The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
          "ja": "教育用Yee FDTD。真空・Fresnel界面・s/p偏光・PMLの既存例を保持し、第6版で一次元垂直入射のOhmic・受動Lorentz板を追加。帯域解析解、反射・透過・直接散逸・物質蓄積、修正離散収支・物理流束と格子・時間収束を分けて検査。一般分散、多共鳴、斜め分散入射、分散PML、一般2/3次元の包括的検証ではない。 追加固定例：Ezの無損失2D円柱のみで、3D球ではありません。階段状形状の誤差を記録し、一般の曲面2次精度や任意周波数・材料での精密散乱を保証しません。 追加固定例：任意の横方向分布ではなく単一kyの実空間制限です。1つの受動Lorentz極と有限帯域・有限窓のみ。Gaussian尾は厳密には非零で、窓診断と参照誤差を別記します。 全周波数で厳密にcap反射が未到達という証明ではありません。 追加固定例：有限kx帯域の中心角が80度で、全成分が厳密に80度ではありません。無PML参照は同じ離散化・初期場を使い、伝播分散を除いた境界誤差用です。任意角度・材料での大域安定性証明ではありません。 固定PMLの空間次数を測る族ではなく、旧100検査だけでpeak12の大域安定性が証明されたとはしません。"
        },
        "metadata_review": {
          "level": "Original educational Yee code: continuum slab/packet checks, direct dissipative work and oscillator storage, discrete/physical energy budgets, spatial/temporal refinement and independent ZIP reruns.",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Yee finite-difference time-domain method",
          "ja": "Yee FDTD"
        },
        "next_deliverable": {
          "en": "Separately validate multiple resonances, oblique dispersive interfaces and dispersive-media PML.",
          "ja": "多共鳴・斜め分散界面と分散媒質PMLは別に検証。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/fdtd/#algorithm",
          "ja": "/numerical-methods-atlas/ja/read/fdtd/#algorithm"
        },
        "references": [
          {
            "label": "Numerical solution of initial boundary value problems involving maxwell's equations in isotropic media (1966)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1109/tap.1966.1138693"
          },
          {
            "label": "Fadime Bekmambetova and Xinyue Zhang and Piero Triverio (2017). A Dissipation Theory for Three-Dimensional FDTD with Application to Stability Analysis and Subgridding",
            "scope": "Research preprint v2; energy Eq26 and strict CFL Eq35 consulted. Not a claim to implement its subgridding method.",
            "url": "https://arxiv.org/abs/1705.02274v2"
          },
          {
            "label": "Jean-Pierre Bérenger (1994). A Perfectly Matched Layer for the Absorption of Electromagnetic Waves",
            "scope": "Original split-field PML publication: bibliographic identity and abstract checked. Original full text was not available for inspection. The implemented reduction and discrete balance are derived and tested separately; consult Johnson for the matched-layer interpretation.",
            "url": "https://doi.org/10.1006/jcph.1994.1159"
          },
          {
            "label": "Steven G. Johnson (2021). Notes on Perfectly Matched Layers (PMLs)",
            "scope": "Author notes, selected sections3.4,4.1–4.2 and7.1–7.3: independent x/y coordinate stretches and simultaneous corner damping, matching electric/magnetic rates, anisotropic interpretation, discretization reflections and incidence limitations. Not a complete audit of every PML formulation.",
            "url": "https://arxiv.org/abs/2108.05348v1"
          },
          {
            "label": "Markus Zahn (2003). Electromagnetic Field Theory: A Problem Solving Approach",
            "scope": "Author textbook, selected sections 7-6-1/7-6-2 (printed pp522–524), 7-9-1 (pp538–540), and 7-9-3/7-9-4 (pp541–544): normal/oblique Fresnel amplitudes, Snell and critical angles, evanescent fields, p-polarized Brewster condition and normal-power weighting. Field/sign conventions are adapted explicitly. Not an original Fresnel publication or a full-book audit. Selected sections 7-2-1 and 7-6-3 additionally consulted for conducting waves, complex wavenumber and conducting-interface context; the finite Lorentz slab and midpoint energy law are derived separately.",
            "url": "https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/pages/about-this-book/"
          },
          {
            "label": "Meep developers (accessed 2026). Materials — official documentation",
            "scope": "Official HTML, selected Material Dispersion, Loss and Gain, and Conductivity and Complex ε sections: Lorentz polarization equation and exp(−iωt) convention. Meep uses a D-conductivity convention; this example instead uses conventional σE. Its explicit-ADE resonance stability bound is not attributed to our implicit midpoint update. No Meep numerical comparison or full documentation audit.",
            "url": "https://meep.readthedocs.io/en/latest/Materials/"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Fixed-input Yee FDTD checks for vacuum, Fresnel interfaces, PML and 1D lossy/Lorentz slabs. Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope. Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope. Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope.",
          "ja": "Yee FDTDの真空・Fresnel界面・PMLと一次元の損失・Lorentz分散板を固定入力で検証。 追加固定例：2D誘電体円柱のMie散乱幅。条件と検証範囲は各配布版で確認してください。 追加固定例：Lorentz分散板へのs/p斜め入射。条件と検証範囲は各配布版で確認してください。 追加固定例：分散媒質の浅い入射角と長時間PML。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials.",
                "ja": "Ezの無損失2D円柱のみで、3D球ではありません。階段状形状の誤差を記録し、一般の曲面2次精度や任意周波数・材料での精密散乱を保証しません。"
              }
            ],
            "release": {
              "case_ids": [
                "cylinder-mie2d"
              ],
              "edition": "2026-11-24-r2",
              "group": "maxwell-cylinder"
            },
            "scope": {
              "en": "Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope.",
              "ja": "追加固定例：2D誘電体円柱のMie散乱幅。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed.",
                "ja": "任意の横方向分布ではなく単一kyの実空間制限です。1つの受動Lorentz極と有限帯域・有限窓のみ。Gaussian尾は厳密には非零で、窓診断と参照誤差を別記します。 全周波数で厳密にcap反射が未到達という証明ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "lorentz-oblique-sp"
              ],
              "edition": "2026-11-24-r2",
              "group": "maxwell-lorentz"
            },
            "scope": {
              "en": "Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope.",
              "ja": "追加固定例：Lorentz分散板へのs/p斜め入射。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
                "ja": "有限kx帯域の中心角が80度で、全成分が厳密に80度ではありません。無PML参照は同じ離散化・初期場を使い、伝播分散を除いた境界誤差用です。任意角度・材料での大域安定性証明ではありません。 固定PMLの空間次数を測る族ではなく、旧100検査だけでpeak12の大域安定性が証明されたとはしません。"
              }
            ],
            "release": {
              "case_ids": [
                "dispersive-grazing-pml"
              ],
              "edition": "2026-11-24-r2",
              "group": "maxwell-grazing"
            },
            "scope": {
              "en": "Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope.",
              "ja": "追加固定例：分散媒質の浅い入射角と長時間PML。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless normalized length, time and fields.",
        "units_ja": "無次元。長さ・時間・場を規格化。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/112",
        "record_sha256": "fde559ae7110c110ddc17a1a4bd47ca2016f905355c848beb18e1cabbc38645a",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/fdtd/#algorithm",
      "ja": "/numerical-methods-atlas/ja/read/fdtd/#algorithm"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Fixed-input Yee FDTD checks for vacuum, Fresnel interfaces, PML and 1D lossy/Lorentz slabs. Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope. Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope. Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope. Educational Yee FDTD: retained vacuum/Fresnel/s-p/PML examples plus r6 1D normal-incidence Ohmic and passive Lorentz slabs. Spectral references, R/T, direct dissipation, material storage, modified/physical budgets and space/time refinement are separate checks. Not blanket validation of general dispersion, multiple resonances, oblique dispersive incidence, dispersive PML or general 2D/3D. Additional fixed examples: This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials. Additional fixed examples: This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed. Additional fixed examples: The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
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
      "title": "Yee finite-difference time-domain method",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-fdtd"
    },
    "coverage": "Resource metadata for method fdtd. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_fdtd.md",
        "id": {
          "type": "local",
          "value": "nma-method-fdtd-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Fixed-input Yee FDTD checks for vacuum, Fresnel interfaces, PML and 1D lossy/Lorentz slabs. Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope. Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope. Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope. Educational Yee FDTD: retained vacuum/Fresnel/s-p/PML examples plus r6 1D normal-incidence Ohmic and passive Lorentz slabs. Spectral references, R/T, direct dissipation, material storage, modified/physical budgets and space/time refinement are separate checks. Not blanket validation of general dispersion, multiple resonances, oblique dispersive incidence, dispersive PML or general 2D/3D. Additional fixed examples: This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials. Additional fixed examples: This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed. Additional fixed examples: The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
        "keywords": [
          "method",
          "fdtd",
          "Yee FDTD",
          "Yee finite-difference time-domain method",
          "FDTD法",
          "finite difference time domain",
          "有限差分時間領域法",
          "Yee法",
          "nma-method-fdtd"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Yee finite-difference time-domain method",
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
  "id": "nma-method-fdtd",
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
    "fdtd",
    "Yee FDTD",
    "Yee finite-difference time-domain method",
    "FDTD法",
    "finite difference time domain",
    "有限差分時間領域法",
    "Yee法",
    "nma-method-fdtd"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Yee finite-difference time-domain method",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-fdtd",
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

# Yee finite-difference time-domain method

Metadata record describing an atlas method resource. Fixed-input Yee FDTD checks for vacuum, Fresnel interfaces, PML and 1D lossy/Lorentz slabs. Additional fixed examples: Mie scattering width of a two-dimensional dielectric cylinder. See each release for assumptions and checked scope. Additional fixed examples: Oblique s/p incidence on a Lorentz-dispersive slab. See each release for assumptions and checked scope. Additional fixed examples: Long-time grazing PML in a dispersive medium. See each release for assumptions and checked scope. Educational Yee FDTD: retained vacuum/Fresnel/s-p/PML examples plus r6 1D normal-incidence Ohmic and passive Lorentz slabs. Spectral references, R/T, direct dissipation, material storage, modified/physical budgets and space/time refinement are separate checks. Not blanket validation of general dispersion, multiple resonances, oblique dispersive incidence, dispersive PML or general 2D/3D. Additional fixed examples: This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials. Additional fixed examples: This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed. Additional fixed examples: The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.

## Identity and scope

- Card ID: nma-method-fdtd
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/112
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Yee FDTD

Yee FDTDの真空・Fresnel界面・PMLと一次元の損失・Lorentz分散板を固定入力で検証。 追加固定例：2D誘電体円柱のMie散乱幅。条件と検証範囲は各配布版で確認してください。 追加固定例：Lorentz分散板へのs/p斜め入射。条件と検証範囲は各配布版で確認してください。 追加固定例：分散媒質の浅い入射角と長時間PML。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
