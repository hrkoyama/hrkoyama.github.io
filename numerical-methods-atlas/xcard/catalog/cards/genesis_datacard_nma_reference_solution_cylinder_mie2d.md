---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Exterior series and scattering width of a dielectric cylinder\". Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle. Independent ordinary cylindrical Bessel/Hankel boundary algebra and NIST Wronskian controls. Compare the analytical exterior field and total scattering width with actual finite-grid Yee fields. The extinction identity only checks the reference; it is not an additional measured FDTD observable. The exact circle differs from the declared staircase geometry. Retain the original coarse two-point collocation failure; a separate four-point diagnostic uses the unchanged 2% analytic-flux criterion. Model identifier: maxwell. Reference formula: E_z^{\\mathrm{sca}}=\\sum_n i^n a_nH_n^{(1)}(kr)e^{in\\theta},\\quad\\Sigma_{\\mathrm{sca}}=4\\sum_n|a_n|^2/k. Published parameters: {\"burn_periods\": 32, \"contours\": [1.0, 1.5], \"courant\": 0.6, \"epsilon\": 2.25, \"id\": \"cylinder-mie2d\", \"length\": 6.0, \"omega\": 6.283185307179586, \"pml_order\": 3, \"pml_peak\": 12.0, \"pml_thickness\": 1.0, \"ppw\": [12, 18, 24], \"radius\": 0.25, \"sample_periods\": 8}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "cylinder-mie2d",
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
      "en": "Exterior series and scattering width of a dielectric cylinder",
      "ja": "誘電体円柱の外部級数と散乱幅"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution cylinder-mie2d. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle.",
          "ja": "無損失無限円柱、Ez偏光、c=ε0=μ0=1、半径0.25、ε=2.25、真空波長1。解析場は厳密な円の外部だけです。"
        },
        "bounds": [
          [
            -3,
            3
          ],
          [
            -3,
            3
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "note": "Read the complete substantive benchmark description: two-dimensional dielectric cylinder, TFSF, angular far field and lossless cross sections. Did not read the associated simulation files, theory table or cited book; no external numerical data imported. Publication and revision dates have not been verified. Accessed on 2026-11-24; this is a consultation date, not a publication year.",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "Mie scattering 2D",
            "url": "https://optics.ansys.com/hc/en-us/articles/360042703373-Mie-scattering-2D"
          },
          {
            "accessed_on": "2026-11-24",
            "note": "Read section 10.5, especially equation 10.5.3 for the ordinary J/Hankel1 Wronskian; version 1.2.8. Cylinder boundary algebra is independently derived here. The year 2026 denotes DLMF version 1.2.8, released on 2026-09-15, not its initial publication year. Accessed on 2026-11-24.",
            "release_date": "2026-09-15",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "Bessel and Hankel Wronskians, section10.5",
            "url": "https://dlmf.nist.gov/10.5",
            "version": "1.2.8",
            "year": 2026,
            "year_role": "version"
          }
        ],
        "components": [
          "scattered Ez phasor",
          "scattering width",
          "series extinction identity"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "E_z^{\\mathrm{sca}}=\\sum_n i^n a_nH_n^{(1)}(kr)e^{in\\theta},\\quad\\Sigma_{\\mathrm{sca}}=4\\sum_n|a_n|^2/k",
        "id": "cylinder-mie2d",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "maxwell",
        "parameters": {
          "burn_periods": 32,
          "contours": [
            1.0,
            1.5
          ],
          "courant": 0.6,
          "epsilon": 2.25,
          "id": "cylinder-mie2d",
          "length": 6.0,
          "omega": 6.283185307179586,
          "pml_order": 3,
          "pml_peak": 12.0,
          "pml_thickness": 1.0,
          "ppw": [
            12,
            18,
            24
          ],
          "radius": 0.25,
          "sample_periods": 8
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-maxwell-cylinder/#cylinder-mie2d",
          "ja": "/numerical-methods-atlas/ja/read/validation-maxwell-cylinder/#cylinder-mie2d"
        },
        "reference_scope": "Independent ordinary cylindrical Bessel/Hankel boundary algebra and NIST Wronskian controls. Compare the analytical exterior field and total scattering width with actual finite-grid Yee fields. The extinction identity only checks the reference; it is not an additional measured FDTD observable. The exact circle differs from the declared staircase geometry. Retain the original coarse two-point collocation failure; a separate four-point diagnostic uses the unchanged 2% analytic-flux criterion.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja"
                },
                "id": "cylinder-mie2d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "fdtd",
                  "leapfrog"
                ],
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder",
                  "ja": "2D誘電体円柱のMie散乱幅"
                },
                "scope": {
                  "en": "Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
                  "ja": "実際の2D散乱場を進め、閉曲線Poynting流束と独立な円柱級数を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=ja"
            },
            "id": "cylinder-mie2d",
            "image": {
              "caption": {
                "en": "Real part of the actual saved scattered electric phasor on the finest two-dimensional grid. The central white region is a diagnostic mask at r<0.4, distinct from the physical cylinder radius0.25.",
                "ja": "保存した最細格子の実2D散乱電場phasorの実部。 図の中央の白抜きは診断用のr<0.4のマスクで、物理円柱の半径0.25とは区別します。"
              },
              "height": 520,
              "sha256": "6968b65203b7829eae49e2b0219dd18441bbeb3635c9bb7fbae972b5cc43942e",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d-preview.png",
              "width": 648
            },
            "name": {
              "en": "Mie scattering width of a two-dimensional dielectric cylinder",
              "ja": "2D誘電体円柱のMie散乱幅"
            },
            "note": {
              "en": "This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials.",
              "ja": "Ezの無損失2D円柱のみで、3D球ではありません。階段状形状の誤差を記録し、一般の曲面2次精度や任意周波数・材料での精密散乱を保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://optics.ansys.com/hc/en-us/articles/360042703373-Mie-scattering-2D",
          "https://dlmf.nist.gov/10.5"
        ],
        "title": {
          "en": "Exterior series and scattering width of a dielectric cylinder",
          "ja": "誘電体円柱の外部級数と散乱幅"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/cylinder-mie2d/?lang=en#cylinder-mie2d-en-measurements",
          "ja": "/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja#cylinder-mie2d-ja-measurements"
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
        "pointer": "/cases/74",
        "record_sha256": "11343260a09a91663c3d78040e9b9c4426aabcabbcc2438f6f78c37bddd37f55",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-maxwell-cylinder/#cylinder-mie2d",
      "ja": "/numerical-methods-atlas/ja/read/validation-maxwell-cylinder/#cylinder-mie2d"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Exterior series and scattering width of a dielectric cylinder\". Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle. Independent ordinary cylindrical Bessel/Hankel boundary algebra and NIST Wronskian controls. Compare the analytical exterior field and total scattering width with actual finite-grid Yee fields. The extinction identity only checks the reference; it is not an additional measured FDTD observable. The exact circle differs from the declared staircase geometry. Retain the original coarse two-point collocation failure; a separate four-point diagnostic uses the unchanged 2% analytic-flux criterion. Model identifier: maxwell. Reference formula: E_z^{\\mathrm{sca}}=\\sum_n i^n a_nH_n^{(1)}(kr)e^{in\\theta},\\quad\\Sigma_{\\mathrm{sca}}=4\\sum_n|a_n|^2/k. Published parameters: {\"burn_periods\": 32, \"contours\": [1.0, 1.5], \"courant\": 0.6, \"epsilon\": 2.25, \"id\": \"cylinder-mie2d\", \"length\": 6.0, \"omega\": 6.283185307179586, \"pml_order\": 3, \"pml_peak\": 12.0, \"pml_thickness\": 1.0, \"ppw\": [12, 18, 24], \"radius\": 0.25, \"sample_periods\": 8}.",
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
      "title": "Exterior series and scattering width of a dielectric cylinder",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-cylinder-mie2d"
    },
    "coverage": "Resource metadata for reference-solution cylinder-mie2d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_cylinder_mie2d.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-cylinder-mie2d-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Exterior series and scattering width of a dielectric cylinder\". Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle. Independent ordinary cylindrical Bessel/Hankel boundary algebra and NIST Wronskian controls. Compare the analytical exterior field and total scattering width with actual finite-grid Yee fields. The extinction identity only checks the reference; it is not an additional measured FDTD observable. The exact circle differs from the declared staircase geometry. Retain the original coarse two-point collocation failure; a separate four-point diagnostic uses the unchanged 2% analytic-flux criterion. Model identifier: maxwell. Reference formula: E_z^{\\mathrm{sca}}=\\sum_n i^n a_nH_n^{(1)}(kr)e^{in\\theta},\\quad\\Sigma_{\\mathrm{sca}}=4\\sum_n|a_n|^2/k. Published parameters: {\"burn_periods\": 32, \"contours\": [1.0, 1.5], \"courant\": 0.6, \"epsilon\": 2.25, \"id\": \"cylinder-mie2d\", \"length\": 6.0, \"omega\": 6.283185307179586, \"pml_order\": 3, \"pml_peak\": 12.0, \"pml_thickness\": 1.0, \"ppw\": [12, 18, 24], \"radius\": 0.25, \"sample_periods\": 8}.",
        "keywords": [
          "reference-solution",
          "cylinder-mie2d",
          "誘電体円柱の外部級数と散乱幅",
          "Exterior series and scattering width of a dielectric cylinder",
          "nma-reference-solution-cylinder-mie2d"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Exterior series and scattering width of a dielectric cylinder",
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
  "id": "nma-reference-solution-cylinder-mie2d",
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
    "cylinder-mie2d",
    "誘電体円柱の外部級数と散乱幅",
    "Exterior series and scattering width of a dielectric cylinder",
    "nma-reference-solution-cylinder-mie2d"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Exterior series and scattering width of a dielectric cylinder",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-cylinder-mie2d",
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

# Exterior series and scattering width of a dielectric cylinder

NaN metadata entry for the reference solution "Exterior series and scattering width of a dielectric cylinder". Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle. Independent ordinary cylindrical Bessel/Hankel boundary algebra and NIST Wronskian controls. Compare the analytical exterior field and total scattering width with actual finite-grid Yee fields. The extinction identity only checks the reference; it is not an additional measured FDTD observable. The exact circle differs from the declared staircase geometry. Retain the original coarse two-point collocation failure; a separate four-point diagnostic uses the unchanged 2% analytic-flux criterion. Model identifier: maxwell. Reference formula: E_z^{\mathrm{sca}}=\sum_n i^n a_nH_n^{(1)}(kr)e^{in\theta},\quad\Sigma_{\mathrm{sca}}=4\sum_n|a_n|^2/k. Published parameters: {"burn_periods": 32, "contours": [1.0, 1.5], "courant": 0.6, "epsilon": 2.25, "id": "cylinder-mie2d", "length": 6.0, "omega": 6.283185307179586, "pml_order": 3, "pml_peak": 12.0, "pml_thickness": 1.0, "ppw": [12, 18, 24], "radius": 0.25, "sample_periods": 8}.

## Identity and scope

- Card ID: nma-reference-solution-cylinder-mie2d
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/74
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

誘電体円柱の外部級数と散乱幅



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
