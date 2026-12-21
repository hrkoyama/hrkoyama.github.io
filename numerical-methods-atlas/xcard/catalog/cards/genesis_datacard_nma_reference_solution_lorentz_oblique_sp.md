---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Complex oblique Fresnel coefficients and direct Lorentz-slab loss\". Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz. Independent continuum complex-root Fresnel slab algebra and direct volume dissipation, qualified for boundary continuity, passivity and quadrature. A separate closed finite-window vacuum geometric sum checks actual discrete monitor sampling. The analytical reference is frequency-domain r/t/R/T/A, not an exact transient Lorentz pulse field. Numerical vacuum propagation is explicitly removed; direct loss is not defined as 1-R-T. Model identifier: maxwell-lorentz. Reference formula: \\varepsilon(\\omega)=\\varepsilon_\\infty+f/(\\omega_0^2-\\omega^2-i\\gamma\\omega)+i\\sigma/\\omega. Published parameters: {\"carrier\": 6.0, \"center\": -8.0, \"courant\": 0.6, \"domain\": [-24.0, 36.0], \"final_time\": 60.0, \"frequencies\": [5.1, 6.0, 6.9], \"id\": \"lorentz-oblique-sp\", \"ky\": 4.0, \"left_monitor\": 0.0, \"material\": {\"delta_epsilon\": 0.75, \"epsilon_inf\": 1.5, \"gamma\": 0.5, \"omega0\": 9.0, \"sigma\": 0.04}, \"ny\": [32, 64, 128], \"original_h\": [0.0625, 0.03125, 0.015625], \"polarizations\": [\"s\", \"p\"], \"right_monitor\": 8.0, \"slab\": [4.0, 5.0], \"snapshots\": 5, \"width\": 2.0}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "lorentz-oblique-sp",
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
      "en": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
      "ja": "斜め入射の複素Fresnel係数とLorentz板の直接散逸"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lorentz-oblique-sp. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz.",
          "ja": "外側真空、ky=4、板[4,5]、ε∞=1.5、Δε=0.75、ω0=9、γ=0.5、σ=0.04。s=Ezとp=Hzをω=5.1/6/6.9で比較します。"
        },
        "bounds": [
          [
            -24,
            36
          ],
          [
            0,
            1.5707963267948966
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "note": "Read Material Dispersion, Numerical Stability, Loss and Gain, and Conductivity. Confirmed the exp(-i omega t) convention, Lorentz polarization and dispersive-PML warning. Our sigma E conductivity and midpoint update differ from Meep. Unversioned latest documentation; no original Yee or Roden-Gedney paper claim. Publication and revision dates have not been verified. Accessed on 2026-11-24; this is a consultation date, not a publication year.",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "Meep Materials documentation",
            "url": "https://meep.readthedocs.io/en/latest/Materials/"
          }
        ],
        "components": [
          "complex r",
          "complex t",
          "R",
          "T",
          "direct volume absorptance"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "\\varepsilon(\\omega)=\\varepsilon_\\infty+f/(\\omega_0^2-\\omega^2-i\\gamma\\omega)+i\\sigma/\\omega",
        "id": "lorentz-oblique-sp",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "maxwell-lorentz",
        "parameters": {
          "carrier": 6.0,
          "center": -8.0,
          "courant": 0.6,
          "domain": [
            -24.0,
            36.0
          ],
          "final_time": 60.0,
          "frequencies": [
            5.1,
            6.0,
            6.9
          ],
          "id": "lorentz-oblique-sp",
          "ky": 4.0,
          "left_monitor": 0.0,
          "material": {
            "delta_epsilon": 0.75,
            "epsilon_inf": 1.5,
            "gamma": 0.5,
            "omega0": 9.0,
            "sigma": 0.04
          },
          "ny": [
            32,
            64,
            128
          ],
          "original_h": [
            0.0625,
            0.03125,
            0.015625
          ],
          "polarizations": [
            "s",
            "p"
          ],
          "right_monitor": 8.0,
          "slab": [
            4.0,
            5.0
          ],
          "snapshots": 5,
          "width": 2.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-maxwell-lorentz/#lorentz-oblique-sp",
          "ja": "/numerical-methods-atlas/ja/read/validation-maxwell-lorentz/#lorentz-oblique-sp"
        },
        "reference_scope": "Independent continuum complex-root Fresnel slab algebra and direct volume dissipation, qualified for boundary continuity, passivity and quadrature. A separate closed finite-window vacuum geometric sum checks actual discrete monitor sampling. The analytical reference is frequency-domain r/t/R/T/A, not an exact transient Lorentz pulse field. Numerical vacuum propagation is explicitly removed; direct loss is not defined as 1-R-T.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja"
                },
                "id": "lorentz-oblique-sp",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
                  "ja": "Lorentz分散板へのs/p斜め入射"
                },
                "scope": {
                  "en": "Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references.",
                  "ja": "有限波束の実進行から複素r/t・R/T・直接散逸を求め、複素Fresnel参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=ja"
            },
            "id": "lorentz-oblique-sp",
            "image": {
              "caption": {
                "en": "Actual saved p-polarized electric field reconstructed over the periodic y direction at ky=4. One transverse y period is shown. The displayed x and y scales differ to make the fields visible.",
                "ja": "保存したp偏光の実電場をky=4の周期y方向へ再構成した場。 周期y方向の1周期を表示しています。波形を見やすくするため、x軸とy軸の表示縮尺は異なります。"
              },
              "height": 520,
              "sha256": "b85480fcaeb675536ed6da9f82006b72cb86954d36ee08958ba957b850c4c9ca",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp-preview.png",
              "width": 1050
            },
            "name": {
              "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
              "ja": "Lorentz分散板へのs/p斜め入射"
            },
            "note": {
              "en": "This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed.",
              "ja": "任意の横方向分布ではなく単一kyの実空間制限です。1つの受動Lorentz極と有限帯域・有限窓のみ。Gaussian尾は厳密には非零で、窓診断と参照誤差を別記します。 全周波数で厳密にcap反射が未到達という証明ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://meep.readthedocs.io/en/latest/Materials/"
        ],
        "title": {
          "en": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
          "ja": "斜め入射の複素Fresnel係数とLorentz板の直接散逸"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en#lorentz-oblique-sp-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja#lorentz-oblique-sp-ja-measurements"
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
        "pointer": "/cases/75",
        "record_sha256": "c1b637674368a88b5013fb33065aed8cef06b0f6b4a2213cf7c9b231bc6f6dfb",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-maxwell-lorentz/#lorentz-oblique-sp",
      "ja": "/numerical-methods-atlas/ja/read/validation-maxwell-lorentz/#lorentz-oblique-sp"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Complex oblique Fresnel coefficients and direct Lorentz-slab loss\". Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz. Independent continuum complex-root Fresnel slab algebra and direct volume dissipation, qualified for boundary continuity, passivity and quadrature. A separate closed finite-window vacuum geometric sum checks actual discrete monitor sampling. The analytical reference is frequency-domain r/t/R/T/A, not an exact transient Lorentz pulse field. Numerical vacuum propagation is explicitly removed; direct loss is not defined as 1-R-T. Model identifier: maxwell-lorentz. Reference formula: \\varepsilon(\\omega)=\\varepsilon_\\infty+f/(\\omega_0^2-\\omega^2-i\\gamma\\omega)+i\\sigma/\\omega. Published parameters: {\"carrier\": 6.0, \"center\": -8.0, \"courant\": 0.6, \"domain\": [-24.0, 36.0], \"final_time\": 60.0, \"frequencies\": [5.1, 6.0, 6.9], \"id\": \"lorentz-oblique-sp\", \"ky\": 4.0, \"left_monitor\": 0.0, \"material\": {\"delta_epsilon\": 0.75, \"epsilon_inf\": 1.5, \"gamma\": 0.5, \"omega0\": 9.0, \"sigma\": 0.04}, \"ny\": [32, 64, 128], \"original_h\": [0.0625, 0.03125, 0.015625], \"polarizations\": [\"s\", \"p\"], \"right_monitor\": 8.0, \"slab\": [4.0, 5.0], \"snapshots\": 5, \"width\": 2.0}.",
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
      "title": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lorentz-oblique-sp"
    },
    "coverage": "Resource metadata for reference-solution lorentz-oblique-sp. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lorentz_oblique_sp.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lorentz-oblique-sp-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Complex oblique Fresnel coefficients and direct Lorentz-slab loss\". Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz. Independent continuum complex-root Fresnel slab algebra and direct volume dissipation, qualified for boundary continuity, passivity and quadrature. A separate closed finite-window vacuum geometric sum checks actual discrete monitor sampling. The analytical reference is frequency-domain r/t/R/T/A, not an exact transient Lorentz pulse field. Numerical vacuum propagation is explicitly removed; direct loss is not defined as 1-R-T. Model identifier: maxwell-lorentz. Reference formula: \\varepsilon(\\omega)=\\varepsilon_\\infty+f/(\\omega_0^2-\\omega^2-i\\gamma\\omega)+i\\sigma/\\omega. Published parameters: {\"carrier\": 6.0, \"center\": -8.0, \"courant\": 0.6, \"domain\": [-24.0, 36.0], \"final_time\": 60.0, \"frequencies\": [5.1, 6.0, 6.9], \"id\": \"lorentz-oblique-sp\", \"ky\": 4.0, \"left_monitor\": 0.0, \"material\": {\"delta_epsilon\": 0.75, \"epsilon_inf\": 1.5, \"gamma\": 0.5, \"omega0\": 9.0, \"sigma\": 0.04}, \"ny\": [32, 64, 128], \"original_h\": [0.0625, 0.03125, 0.015625], \"polarizations\": [\"s\", \"p\"], \"right_monitor\": 8.0, \"slab\": [4.0, 5.0], \"snapshots\": 5, \"width\": 2.0}.",
        "keywords": [
          "reference-solution",
          "lorentz-oblique-sp",
          "斜め入射の複素Fresnel係数とLorentz板の直接散逸",
          "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
          "nma-reference-solution-lorentz-oblique-sp"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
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
  "id": "nma-reference-solution-lorentz-oblique-sp",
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
    "lorentz-oblique-sp",
    "斜め入射の複素Fresnel係数とLorentz板の直接散逸",
    "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
    "nma-reference-solution-lorentz-oblique-sp"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lorentz-oblique-sp",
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

# Complex oblique Fresnel coefficients and direct Lorentz-slab loss

NaN metadata entry for the reference solution "Complex oblique Fresnel coefficients and direct Lorentz-slab loss". Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz. Independent continuum complex-root Fresnel slab algebra and direct volume dissipation, qualified for boundary continuity, passivity and quadrature. A separate closed finite-window vacuum geometric sum checks actual discrete monitor sampling. The analytical reference is frequency-domain r/t/R/T/A, not an exact transient Lorentz pulse field. Numerical vacuum propagation is explicitly removed; direct loss is not defined as 1-R-T. Model identifier: maxwell-lorentz. Reference formula: \varepsilon(\omega)=\varepsilon_\infty+f/(\omega_0^2-\omega^2-i\gamma\omega)+i\sigma/\omega. Published parameters: {"carrier": 6.0, "center": -8.0, "courant": 0.6, "domain": [-24.0, 36.0], "final_time": 60.0, "frequencies": [5.1, 6.0, 6.9], "id": "lorentz-oblique-sp", "ky": 4.0, "left_monitor": 0.0, "material": {"delta_epsilon": 0.75, "epsilon_inf": 1.5, "gamma": 0.5, "omega0": 9.0, "sigma": 0.04}, "ny": [32, 64, 128], "original_h": [0.0625, 0.03125, 0.015625], "polarizations": ["s", "p"], "right_monitor": 8.0, "slab": [4.0, 5.0], "snapshots": 5, "width": 2.0}.

## Identity and scope

- Card ID: nma-reference-solution-lorentz-oblique-sp
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/75
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

斜め入射の複素Fresnel係数とLorentz板の直接散逸



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
