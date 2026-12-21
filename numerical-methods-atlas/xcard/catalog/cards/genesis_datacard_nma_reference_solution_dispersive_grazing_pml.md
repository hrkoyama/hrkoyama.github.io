---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Isolated same-grid reference for a long grazing dispersive packet\". The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700. An independent 5 × 5 no-PML Fourier update matrix solves the constitutive block by LU instead of the primary scalar elimination, then propagates its eigenmodes. Compare periodic boxes of length 2048 and 4096 at every requested native point and time before cache use. The same discretization and initialization intentionally isolate boundary error from bulk dispersion; this is not an independent continuum time integrator. A separate continuum scalar root is only a carrier-dispersion diagnostic. Small operator checks and finite long trajectories are not a general dispersive-PML stability proof. The revised family changes grid and layer strength together; it is not a fixed-PML spatial-order test. The first fixed-peak experiment and its two unmet ratio gates remain retained. Reference type: numerical-reference. Model identifier: maxwell-lorentz. Reference formula: \\widehat U^n(k_x)=M(k_x,\\Delta t)^n\\widehat U^0(k_x),\\quad K_y=2\\sin(k_y\\Delta y/2)/\\Delta y. Published parameters: {\"angle_degrees\": 80.0, \"carrier\": 6.0, \"cells\": [512, 768, 1024], \"center\": 32.0, \"courant\": 0.6, \"damping_companion_gamma\": 0.005, \"envelope_sigma_x\": 4.0, \"final_time\": 700.0, \"id\": \"dispersive-grazing-pml\", \"length\": 64.0, \"material\": {\"delta_epsilon\": 0.2, \"epsilon_inf\": 1.0, \"gamma\": 0.0, \"omega0\": 12.0, \"sigma\": 0.0}, \"memory\": \"trapezoidal derivative filter; independent new variant; old endpoint-held source unchanged\", \"normal_control_cells\": 512, \"ny\": [16, 24, 32], \"pml_order\": 3, \"pml_peak\": 6.0, \"pml_peak_by_cells\": {\"1024\": 12.0, \"512\": 6.0, \"768\": 9.0}, \"pml_thickness\": 12.0, \"reference_frequency_scope\": \"Finite Gaussian kx-band carrier80deg, not a strictly monochromatic80deg or5.98-6.02-only packet\", \"reference_lengths\": [2048.0, 4096.0], \"snapshots\": 5, \"spectral_cutoff_sigma\": 9.0}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "dispersive-grazing-pml",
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
      "en": "Isolated same-grid reference for a long grazing dispersive packet",
      "ja": "浅角度分散波束の長時間・同格子孤立境界参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution dispersive-grazing-pml. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700.",
          "ja": "均質Lorentz媒質はPML内まで連続し、ε∞=1、Δε=0.2、ω0=12、γ=0または0.005。Ez偏光の有限kx Gaussianはcarrierω=6、中心位相角80度。512/768/1024点とpeak6/9/12を同時細分化し、垂直対照は6、弱減衰細格子対照は12。最終時刻は700です。"
        },
        "bounds": [
          [
            0,
            64
          ],
          [
            0,
            0.9448132780424273
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "note": "Read Material Dispersion, Numerical Stability, Loss and Gain, and Conductivity. Confirmed the exp(-i omega t) convention, Lorentz polarization and dispersive-PML warning. Our sigma E conductivity and midpoint update differ from Meep. Unversioned latest documentation; no original Yee or Roden-Gedney paper claim. Publication and revision dates have not been verified. Accessed on 2026-11-24; this is a consultation date, not a publication year.",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "Meep Materials documentation",
            "url": "https://meep.readthedocs.io/en/latest/Materials/"
          },
          {
            "note": "Read sections 3.2–4.2, equations 7–8 and the time-domain ADE discussion, plus sections 5–7.2 on homogeneity, evanescent fields and grazing/discretization limitations. The served text is updated 2026-08-24. The trapezoidal filter is our derivation; no full original Berenger/Roden-Gedney paper review is claimed.",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "Notes on Perfectly Matched Layers",
            "url": "https://arxiv.org/html/2108.05348v1",
            "year": 2021
          }
        ],
        "components": [
          "native E/H/P/J at five times",
          "boundary-isolated field error",
          "carrier dispersion diagnostic"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "\\widehat U^n(k_x)=M(k_x,\\Delta t)^n\\widehat U^0(k_x),\\quad K_y=2\\sin(k_y\\Delta y/2)/\\Delta y",
        "id": "dispersive-grazing-pml",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "maxwell-lorentz",
        "parameters": {
          "angle_degrees": 80.0,
          "carrier": 6.0,
          "cells": [
            512,
            768,
            1024
          ],
          "center": 32.0,
          "courant": 0.6,
          "damping_companion_gamma": 0.005,
          "envelope_sigma_x": 4.0,
          "final_time": 700.0,
          "id": "dispersive-grazing-pml",
          "length": 64.0,
          "material": {
            "delta_epsilon": 0.2,
            "epsilon_inf": 1.0,
            "gamma": 0.0,
            "omega0": 12.0,
            "sigma": 0.0
          },
          "memory": "trapezoidal derivative filter; independent new variant; old endpoint-held source unchanged",
          "normal_control_cells": 512,
          "ny": [
            16,
            24,
            32
          ],
          "pml_order": 3,
          "pml_peak": 6.0,
          "pml_peak_by_cells": {
            "1024": 12.0,
            "512": 6.0,
            "768": 9.0
          },
          "pml_thickness": 12.0,
          "reference_frequency_scope": "Finite Gaussian kx-band carrier80deg, not a strictly monochromatic80deg or5.98-6.02-only packet",
          "reference_lengths": [
            2048.0,
            4096.0
          ],
          "snapshots": 5,
          "spectral_cutoff_sigma": 9.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-maxwell-grazing/#dispersive-grazing-pml",
          "ja": "/numerical-methods-atlas/ja/read/validation-maxwell-grazing/#dispersive-grazing-pml"
        },
        "reference_scope": "An independent 5 × 5 no-PML Fourier update matrix solves the constitutive block by LU instead of the primary scalar elimination, then propagates its eigenmodes. Compare periodic boxes of length 2048 and 4096 at every requested native point and time before cache use. The same discretization and initialization intentionally isolate boundary error from bulk dispersion; this is not an independent continuum time integrator. A separate continuum scalar root is only a carrier-dispersion diagnostic. Small operator checks and finite long trajectories are not a general dispersive-PML stability proof. The revised family changes grid and layer strength together; it is not a fixed-PML spatial-order test. The first fixed-peak experiment and its two unmet ratio gates remain retained.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja"
                },
                "id": "dispersive-grazing-pml",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium",
                  "ja": "分散媒質の浅い入射角と長時間PML"
                },
                "scope": {
                  "en": "Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid.",
                  "ja": "80度の中心位相角を持つ有限波束をT=700まで進め、境界誤差を同格子の無PML参照から分離します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=ja"
            },
            "id": "dispersive-grazing-pml",
            "image": {
              "caption": {
                "en": "Actual saved grazing electric field reconstructed over the periodic y direction; gray shading marks the PML. One transverse y period is shown. The displayed x and y scales differ to make the fields visible.",
                "ja": "保存した浅角度の実電場を周期y方向へ再構成。灰色はPML領域です。 周期y方向の1周期を表示しています。波形を見やすくするため、x軸とy軸の表示縮尺は異なります。"
              },
              "height": 520,
              "sha256": "9fc94253f358d6715bb32e4820843d38c9ee998aeea07048df1093ef227b9e65",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml-preview.png",
              "width": 1050
            },
            "name": {
              "en": "Long-time grazing PML in a dispersive medium",
              "ja": "分散媒質の浅い入射角と長時間PML"
            },
            "note": {
              "en": "The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
              "ja": "有限kx帯域の中心角が80度で、全成分が厳密に80度ではありません。無PML参照は同じ離散化・初期場を使い、伝播分散を除いた境界誤差用です。任意角度・材料での大域安定性証明ではありません。 固定PMLの空間次数を測る族ではなく、旧100検査だけでpeak12の大域安定性が証明されたとはしません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://meep.readthedocs.io/en/latest/Materials/",
          "https://arxiv.org/html/2108.05348v1"
        ],
        "title": {
          "en": "Isolated same-grid reference for a long grazing dispersive packet",
          "ja": "浅角度分散波束の長時間・同格子孤立境界参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en#dispersive-grazing-pml-en-measurements",
          "ja": "/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja#dispersive-grazing-pml-ja-measurements"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/76",
        "record_sha256": "99e9f87ba7f4f0f6070c4d45d0d1c22d156754baeb702731ce2907e03d3127bd",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-maxwell-grazing/#dispersive-grazing-pml",
      "ja": "/numerical-methods-atlas/ja/read/validation-maxwell-grazing/#dispersive-grazing-pml"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Isolated same-grid reference for a long grazing dispersive packet\". The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700. An independent 5 × 5 no-PML Fourier update matrix solves the constitutive block by LU instead of the primary scalar elimination, then propagates its eigenmodes. Compare periodic boxes of length 2048 and 4096 at every requested native point and time before cache use. The same discretization and initialization intentionally isolate boundary error from bulk dispersion; this is not an independent continuum time integrator. A separate continuum scalar root is only a carrier-dispersion diagnostic. Small operator checks and finite long trajectories are not a general dispersive-PML stability proof. The revised family changes grid and layer strength together; it is not a fixed-PML spatial-order test. The first fixed-peak experiment and its two unmet ratio gates remain retained. Reference type: numerical-reference. Model identifier: maxwell-lorentz. Reference formula: \\widehat U^n(k_x)=M(k_x,\\Delta t)^n\\widehat U^0(k_x),\\quad K_y=2\\sin(k_y\\Delta y/2)/\\Delta y. Published parameters: {\"angle_degrees\": 80.0, \"carrier\": 6.0, \"cells\": [512, 768, 1024], \"center\": 32.0, \"courant\": 0.6, \"damping_companion_gamma\": 0.005, \"envelope_sigma_x\": 4.0, \"final_time\": 700.0, \"id\": \"dispersive-grazing-pml\", \"length\": 64.0, \"material\": {\"delta_epsilon\": 0.2, \"epsilon_inf\": 1.0, \"gamma\": 0.0, \"omega0\": 12.0, \"sigma\": 0.0}, \"memory\": \"trapezoidal derivative filter; independent new variant; old endpoint-held source unchanged\", \"normal_control_cells\": 512, \"ny\": [16, 24, 32], \"pml_order\": 3, \"pml_peak\": 6.0, \"pml_peak_by_cells\": {\"1024\": 12.0, \"512\": 6.0, \"768\": 9.0}, \"pml_thickness\": 12.0, \"reference_frequency_scope\": \"Finite Gaussian kx-band carrier80deg, not a strictly monochromatic80deg or5.98-6.02-only packet\", \"reference_lengths\": [2048.0, 4096.0], \"snapshots\": 5, \"spectral_cutoff_sigma\": 9.0}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Isolated same-grid reference for a long grazing dispersive packet",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-dispersive-grazing-pml"
    },
    "coverage": "Resource metadata for reference-solution dispersive-grazing-pml. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_dispersive_grazing_pml.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-dispersive-grazing-pml-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Isolated same-grid reference for a long grazing dispersive packet\". The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700. An independent 5 × 5 no-PML Fourier update matrix solves the constitutive block by LU instead of the primary scalar elimination, then propagates its eigenmodes. Compare periodic boxes of length 2048 and 4096 at every requested native point and time before cache use. The same discretization and initialization intentionally isolate boundary error from bulk dispersion; this is not an independent continuum time integrator. A separate continuum scalar root is only a carrier-dispersion diagnostic. Small operator checks and finite long trajectories are not a general dispersive-PML stability proof. The revised family changes grid and layer strength together; it is not a fixed-PML spatial-order test. The first fixed-peak experiment and its two unmet ratio gates remain retained. Reference type: numerical-reference. Model identifier: maxwell-lorentz. Reference formula: \\widehat U^n(k_x)=M(k_x,\\Delta t)^n\\widehat U^0(k_x),\\quad K_y=2\\sin(k_y\\Delta y/2)/\\Delta y. Published parameters: {\"angle_degrees\": 80.0, \"carrier\": 6.0, \"cells\": [512, 768, 1024], \"center\": 32.0, \"courant\": 0.6, \"damping_companion_gamma\": 0.005, \"envelope_sigma_x\": 4.0, \"final_time\": 700.0, \"id\": \"dispersive-grazing-pml\", \"length\": 64.0, \"material\": {\"delta_epsilon\": 0.2, \"epsilon_inf\": 1.0, \"gamma\": 0.0, \"omega0\": 12.0, \"sigma\": 0.0}, \"memory\": \"trapezoidal derivative filter; independent new variant; old endpoint-held source unchanged\", \"normal_control_cells\": 512, \"ny\": [16, 24, 32], \"pml_order\": 3, \"pml_peak\": 6.0, \"pml_peak_by_cells\": {\"1024\": 12.0, \"512\": 6.0, \"768\": 9.0}, \"pml_thickness\": 12.0, \"reference_frequency_scope\": \"Finite Gaussian kx-band carrier80deg, not a strictly monochromatic80deg or5.98-6.02-only packet\", \"reference_lengths\": [2048.0, 4096.0], \"snapshots\": 5, \"spectral_cutoff_sigma\": 9.0}.",
        "keywords": [
          "reference-solution",
          "dispersive-grazing-pml",
          "浅角度分散波束の長時間・同格子孤立境界参照",
          "Isolated same-grid reference for a long grazing dispersive packet",
          "nma-reference-solution-dispersive-grazing-pml"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Isolated same-grid reference for a long grazing dispersive packet",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-dispersive-grazing-pml",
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
    "reference-solution",
    "dispersive-grazing-pml",
    "浅角度分散波束の長時間・同格子孤立境界参照",
    "Isolated same-grid reference for a long grazing dispersive packet",
    "nma-reference-solution-dispersive-grazing-pml"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Isolated same-grid reference for a long grazing dispersive packet",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-dispersive-grazing-pml",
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

# Isolated same-grid reference for a long grazing dispersive packet

NaN metadata entry for the reference solution "Isolated same-grid reference for a long grazing dispersive packet". The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700. An independent 5 × 5 no-PML Fourier update matrix solves the constitutive block by LU instead of the primary scalar elimination, then propagates its eigenmodes. Compare periodic boxes of length 2048 and 4096 at every requested native point and time before cache use. The same discretization and initialization intentionally isolate boundary error from bulk dispersion; this is not an independent continuum time integrator. A separate continuum scalar root is only a carrier-dispersion diagnostic. Small operator checks and finite long trajectories are not a general dispersive-PML stability proof. The revised family changes grid and layer strength together; it is not a fixed-PML spatial-order test. The first fixed-peak experiment and its two unmet ratio gates remain retained. Reference type: numerical-reference. Model identifier: maxwell-lorentz. Reference formula: \widehat U^n(k_x)=M(k_x,\Delta t)^n\widehat U^0(k_x),\quad K_y=2\sin(k_y\Delta y/2)/\Delta y. Published parameters: {"angle_degrees": 80.0, "carrier": 6.0, "cells": [512, 768, 1024], "center": 32.0, "courant": 0.6, "damping_companion_gamma": 0.005, "envelope_sigma_x": 4.0, "final_time": 700.0, "id": "dispersive-grazing-pml", "length": 64.0, "material": {"delta_epsilon": 0.2, "epsilon_inf": 1.0, "gamma": 0.0, "omega0": 12.0, "sigma": 0.0}, "memory": "trapezoidal derivative filter; independent new variant; old endpoint-held source unchanged", "normal_control_cells": 512, "ny": [16, 24, 32], "pml_order": 3, "pml_peak": 6.0, "pml_peak_by_cells": {"1024": 12.0, "512": 6.0, "768": 9.0}, "pml_thickness": 12.0, "reference_frequency_scope": "Finite Gaussian kx-band carrier80deg, not a strictly monochromatic80deg or5.98-6.02-only packet", "reference_lengths": [2048.0, 4096.0], "snapshots": 5, "spectral_cutoff_sigma": 9.0}.

## Identity and scope

- Card ID: nma-reference-solution-dispersive-grazing-pml
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/76
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

浅角度分散波束の長時間・同格子孤立境界参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
