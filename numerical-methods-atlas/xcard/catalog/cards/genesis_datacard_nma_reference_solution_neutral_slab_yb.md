---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Neutral rectangular slab: genuine2P reference and YB\". Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Electrostatic1/r point charges: separately coded2P Ewald with self/zero mode; not3P vacuum extrapolation or an external package. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: semi-analytic. Model identifier: coulomb-electrostatics. Reference formula: phi=real2P+nonzero_modes+zero_mode-2alpha*q/sqrt(pi); E=.5sum(q*phi); F=-q grad(phi); DeltaE=2pi*Mz^2/V; DeltaFz=-4pi*q*Mz/V. Published parameters: {\"charges\": [1, -1, 1, -1], \"coulomb_constant\": 1, \"extended_Lz\": [1.5, 3, 6], \"free_axis\": \"z\", \"lateral_lengths\": [1, 1.25], \"periodic_axes\": [\"x\", \"y\"], \"physical_dipole_z\": 0.34}."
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
    "legacy_id": "neutral-slab-yb",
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
      "en": "Neutral rectangular slab: genuine2P reference and YB",
      "ja": "中性長方形スラブ：真2P参照とYB補正"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution neutral-slab-yb. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4.",
          "ja": "Coulomb定数1、Lx1,Ly1.25、Lz1.5/3/6、4電荷±1、非周期zのMz=.34、alpha3/4。 参照alpha/打切り資格、エネルギー差分、真空厚、全力、零モード負対照・遠方ゲージと中性平行移動を分離。 中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
        },
        "bounds": [
          [
            0,
            1
          ],
          [
            0,
            1.25
          ],
          [
            -0.15,
            0.15
          ]
        ],
        "citations": [
          {
            "note": "Eq4 and AppendixA Eq41/zero-mode inspected; rendered selected pages requested. No full-paper audit or spectral-PME implementation claimed.",
            "role": "reference-formula-or-scoped-context",
            "title": "Fast and spectrally accurate Ewald summation for2-periodic electrostatic systems",
            "url": "https://arxiv.org/pdf/1109.1667"
          },
          {
            "note": "Original publisher full text unavailable; no original-text review claimed. Neutral correction independently derived and checked against official LAMMPS implementation/documentation.",
            "role": "reference-formula-or-scoped-context",
            "title": "Ewald summation for systems with slab geometry",
            "url": "https://doi.org/10.1063/1.479595"
          },
          {
            "note": "Slab geometry restrictions and official Ewald::slabcorr neutral formula inspected. No LAMMPS code copied or executed; mutable stable source is contextual, not a numerical dependency.",
            "role": "reference-formula-or-scoped-context",
            "title": "LAMMPS slab Ewald documentation and neutral correction",
            "url": "https://docs.lammps.org/kspace_modify.html"
          }
        ],
        "components": [
          "potential",
          "Fx",
          "Fy",
          "Fz"
        ],
        "dimension": 3,
        "field_type": "system",
        "formula": "phi=real2P+nonzero_modes+zero_mode-2alpha*q/sqrt(pi); E=.5sum(q*phi); F=-q grad(phi); DeltaE=2pi*Mz^2/V; DeltaFz=-4pi*q*Mz/V.",
        "id": "neutral-slab-yb",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "coulomb-electrostatics",
        "parameters": {
          "charges": [
            1,
            -1,
            1,
            -1
          ],
          "coulomb_constant": 1,
          "extended_Lz": [
            1.5,
            3,
            6
          ],
          "free_axis": "z",
          "lateral_lengths": [
            1,
            1.25
          ],
          "periodic_axes": [
            "x",
            "y"
          ],
          "physical_dipole_z": 0.34
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-slab-ewald/#neutral-slab-yb",
          "ja": "/numerical-methods-atlas/ja/read/validation-slab-ewald/#neutral-slab-yb"
        },
        "reference_scope": "Electrostatic1/r point charges: separately coded2P Ewald with self/zero mode; not3P vacuum extrapolation or an external package. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=ja"
                },
                "id": "neutral-slab-yb",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ewald",
                  "slab-ewald"
                ],
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "scope": {
                  "en": "Compare corrected orthorhombic3P Ewald energy/all forces against a separately implemented genuine2P series.",
                  "ja": "4電荷の長方形3P Ewaldに中性スラブ補正を加え、別実装の真2P和のエネルギー・全力成分と照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=ja"
            },
            "id": "neutral-slab-yb",
            "image": {
              "caption": {
                "en": "Validation figure from actual saved fixed-input calculation arrays.",
                "ja": "固定入力を実際に計算した保存配列からの検証図。"
              },
              "height": 592,
              "sha256": "eff9876ae6570ebc5389e65f8a07b774e87e5ebccc7bab97b2e69bdc427c0206",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb-preview.png",
              "width": 920
            },
            "name": {
              "en": "Neutral rectangular slab: genuine2P reference and YB",
              "ja": "中性長方形スラブ：真2P参照とYB補正"
            },
            "note": {
              "en": "Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
              "ja": "中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/1109.1667",
          "https://doi.org/10.1063/1.479595",
          "https://docs.lammps.org/kspace_modify.html"
        ],
        "title": {
          "en": "Neutral rectangular slab: genuine2P reference and YB",
          "ja": "中性長方形スラブ：真2P参照とYB補正"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/neutral-slab-yb/?lang=en#neutral-slab-yb-en-measurements",
          "ja": "/numerical-methods-atlas/validation/neutral-slab-yb/?lang=ja#neutral-slab-yb-ja-measurements"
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
        "pointer": "/cases/50",
        "record_sha256": "00d1195689300c648dff5b9bdd0654fad8ef9a857a48b5c5a607b71acac1b96c",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-slab-ewald/#neutral-slab-yb",
      "ja": "/numerical-methods-atlas/ja/read/validation-slab-ewald/#neutral-slab-yb"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Neutral rectangular slab: genuine2P reference and YB\". Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Electrostatic1/r point charges: separately coded2P Ewald with self/zero mode; not3P vacuum extrapolation or an external package. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: semi-analytic. Model identifier: coulomb-electrostatics. Reference formula: phi=real2P+nonzero_modes+zero_mode-2alpha*q/sqrt(pi); E=.5sum(q*phi); F=-q grad(phi); DeltaE=2pi*Mz^2/V; DeltaFz=-4pi*q*Mz/V. Published parameters: {\"charges\": [1, -1, 1, -1], \"coulomb_constant\": 1, \"extended_Lz\": [1.5, 3, 6], \"free_axis\": \"z\", \"lateral_lengths\": [1, 1.25], \"periodic_axes\": [\"x\", \"y\"], \"physical_dipole_z\": 0.34}.",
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
      "title": "Neutral rectangular slab: genuine2P reference and YB",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-neutral-slab-yb"
    },
    "coverage": "Resource metadata for reference-solution neutral-slab-yb. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_neutral_slab_yb.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-neutral-slab-yb-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Neutral rectangular slab: genuine2P reference and YB\". Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Electrostatic1/r point charges: separately coded2P Ewald with self/zero mode; not3P vacuum extrapolation or an external package. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: semi-analytic. Model identifier: coulomb-electrostatics. Reference formula: phi=real2P+nonzero_modes+zero_mode-2alpha*q/sqrt(pi); E=.5sum(q*phi); F=-q grad(phi); DeltaE=2pi*Mz^2/V; DeltaFz=-4pi*q*Mz/V. Published parameters: {\"charges\": [1, -1, 1, -1], \"coulomb_constant\": 1, \"extended_Lz\": [1.5, 3, 6], \"free_axis\": \"z\", \"lateral_lengths\": [1, 1.25], \"periodic_axes\": [\"x\", \"y\"], \"physical_dipole_z\": 0.34}.",
        "keywords": [
          "reference-solution",
          "neutral-slab-yb",
          "中性長方形スラブ：真2P参照とYB補正",
          "Neutral rectangular slab: genuine2P reference and YB",
          "nma-reference-solution-neutral-slab-yb"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Neutral rectangular slab: genuine2P reference and YB",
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
  "id": "nma-reference-solution-neutral-slab-yb",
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
    "neutral-slab-yb",
    "中性長方形スラブ：真2P参照とYB補正",
    "Neutral rectangular slab: genuine2P reference and YB",
    "nma-reference-solution-neutral-slab-yb"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Neutral rectangular slab: genuine2P reference and YB",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-neutral-slab-yb",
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

# Neutral rectangular slab: genuine2P reference and YB

NaN metadata entry for the reference solution "Neutral rectangular slab: genuine2P reference and YB". Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Electrostatic1/r point charges: separately coded2P Ewald with self/zero mode; not3P vacuum extrapolation or an external package. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: semi-analytic. Model identifier: coulomb-electrostatics. Reference formula: phi=real2P+nonzero_modes+zero_mode-2alpha*q/sqrt(pi); E=.5sum(q*phi); F=-q grad(phi); DeltaE=2pi*Mz^2/V; DeltaFz=-4pi*q*Mz/V. Published parameters: {"charges": [1, -1, 1, -1], "coulomb_constant": 1, "extended_Lz": [1.5, 3, 6], "free_axis": "z", "lateral_lengths": [1, 1.25], "periodic_axes": ["x", "y"], "physical_dipole_z": 0.34}.

## Identity and scope

- Card ID: nma-reference-solution-neutral-slab-yb
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/50
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

中性長方形スラブ：真2P参照とYB補正



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
