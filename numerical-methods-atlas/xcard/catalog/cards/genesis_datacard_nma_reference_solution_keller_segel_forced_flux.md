---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Keller–Segel: a manufactured coupled-flux solution\". On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners. Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity. Model identifier: forced-keller-segel-model. Reference formula: n_t+\\nabla\\cdot(wn)=D_n\\Delta n-\\chi\\nabla\\cdot(n\\nabla c)+rn(1-n)+s_n;\\quad \\tau c_t=D_c\\Delta c+\\alpha n-\\lambda c+s_c;\\quad n_*(x,y,t)=1+0.1e^{-t}\\cos(\\pi x)\\cos(\\pi y),\\quad c_*(x,y,t)=1+0.05e^{-2t}\\cos(\\pi x)\\cos(2\\pi y),\\quad\\psi=\\sin(\\pi x)\\sin(\\pi y)/\\pi,\\quad w=(\\partial_y\\psi,-\\partial_x\\psi). Published parameters: {\"case_id\": \"keller-segel-forced-flux\", \"case_input_keys\": [\"KS\", \"KS_source_probes\", \"KS_probe_times\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/KS\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "keller-segel-forced-flux",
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
      "en": "Keller–Segel: a manufactured coupled-flux solution",
      "ja": "Keller–Segel：連成流束の製造解"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution keller-segel-forced-flux. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners.",
          "ja": "単位正方形でT=0.25まで、n=1+0.1e⁻ᵗcos(πx)cos(πy)、c=1+0.05e⁻²ᵗcos(πx)cos(2πy)に対応する外力を製造し、発散零で境界に接する移流を用います。無次元の係数と外力をinputs.jsonに固定。内面・角の所有を明示して製造外力と境界流束を扱います。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "note": "Atlas-authored manufactured fields, forcing and face-flux derivation/implementation. Evidence is limited to saved component checks, independently written scalar-face/RHS references and cell-average comparisons. No original-paper full-text reading or reproduction of the unforced original problem is claimed.",
            "protocol_url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/PROTOCOL.md",
            "publication_year": 2026,
            "publication_year_display": "2026",
            "read_scope": "Authored exact fields, closed cell-average forcing, independent unexpanded product integrals/scalar face references; source and tests read, actual frozen component/full-run results retained.",
            "review_level": "authored-formulas-and-actually-executed-component-checks",
            "role": "authored-manufactured-reference",
            "title": "Atlas authored Keller–Segel manufactured fields, forcing and finite-volume balance controls (2026-11-25)",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/keller_segel.py",
            "year_role": "atlas-authored-edition"
          }
        ],
        "components": [
          "saved numerical state",
          "independent exact or numerical reference",
          "errors and original study goals"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "n_t+\\nabla\\cdot(wn)=D_n\\Delta n-\\chi\\nabla\\cdot(n\\nabla c)+rn(1-n)+s_n;\\quad \\tau c_t=D_c\\Delta c+\\alpha n-\\lambda c+s_c;\\quad n_*(x,y,t)=1+0.1e^{-t}\\cos(\\pi x)\\cos(\\pi y),\\quad c_*(x,y,t)=1+0.05e^{-2t}\\cos(\\pi x)\\cos(2\\pi y),\\quad\\psi=\\sin(\\pi x)\\sin(\\pi y)/\\pi,\\quad w=(\\partial_y\\psi,-\\partial_x\\psi)",
        "id": "keller-segel-forced-flux",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "forced-keller-segel-model",
        "parameters": {
          "case_id": "keller-segel-forced-flux",
          "case_input_keys": [
            "KS",
            "KS_source_probes",
            "KS_probe_times"
          ],
          "inputs_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/KS",
            "member": "inputs.json",
            "registry_group": "biology-space-controls",
            "sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-biology-space-controls/#keller-segel-forced-flux",
          "ja": "/numerical-methods-atlas/ja/read/validation-biology-space-controls/#keller-segel-forced-flux"
        },
        "reference_scope": "Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja"
                },
                "id": "keller-segel-forced-flux",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "scope": {
                  "en": "Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.",
                  "ja": "滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/keller-segel-forced-flux/?lang=ja"
            },
            "id": "keller-segel-forced-flux",
            "image": {
              "caption": {
                "en": "Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
                "ja": "滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。 著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
              },
              "height": 623,
              "sha256": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png",
              "width": 1827
            },
            "name": {
              "en": "Keller–Segel: a manufactured coupled-flux solution",
              "ja": "Keller–Segel：連成流束の製造解"
            },
            "note": {
              "en": "This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity.",
              "ja": "著者作成の強制2場モデルです。原著の全生物モデル、ピーク形成、真のblow-upやその抑制を実証しません。負値をクリップして正値性を装いません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/keller_segel.py",
          "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/PROTOCOL.md"
        ],
        "title": {
          "en": "Keller–Segel: a manufactured coupled-flux solution",
          "ja": "Keller–Segel：連成流束の製造解"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en#keller-segel-forced-flux-en-measurements",
          "ja": "/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja#keller-segel-forced-flux-ja-measurements"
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
        "pointer": "/cases/130",
        "record_sha256": "ffa90fe093dfc16b5a70ad5a6a01e7aa6a35d579b813b2ae42501a3f23d6cdb3",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-biology-space-controls/#keller-segel-forced-flux",
      "ja": "/numerical-methods-atlas/ja/read/validation-biology-space-controls/#keller-segel-forced-flux"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Keller–Segel: a manufactured coupled-flux solution\". On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners. Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity. Model identifier: forced-keller-segel-model. Reference formula: n_t+\\nabla\\cdot(wn)=D_n\\Delta n-\\chi\\nabla\\cdot(n\\nabla c)+rn(1-n)+s_n;\\quad \\tau c_t=D_c\\Delta c+\\alpha n-\\lambda c+s_c;\\quad n_*(x,y,t)=1+0.1e^{-t}\\cos(\\pi x)\\cos(\\pi y),\\quad c_*(x,y,t)=1+0.05e^{-2t}\\cos(\\pi x)\\cos(2\\pi y),\\quad\\psi=\\sin(\\pi x)\\sin(\\pi y)/\\pi,\\quad w=(\\partial_y\\psi,-\\partial_x\\psi). Published parameters: {\"case_id\": \"keller-segel-forced-flux\", \"case_input_keys\": [\"KS\", \"KS_source_probes\", \"KS_probe_times\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/KS\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}.",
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
      "title": "Keller–Segel: a manufactured coupled-flux solution",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-keller-segel-forced-flux"
    },
    "coverage": "Resource metadata for reference-solution keller-segel-forced-flux. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_keller_segel_forced_flux.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-keller-segel-forced-flux-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Keller–Segel: a manufactured coupled-flux solution\". On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners. Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity. Model identifier: forced-keller-segel-model. Reference formula: n_t+\\nabla\\cdot(wn)=D_n\\Delta n-\\chi\\nabla\\cdot(n\\nabla c)+rn(1-n)+s_n;\\quad \\tau c_t=D_c\\Delta c+\\alpha n-\\lambda c+s_c;\\quad n_*(x,y,t)=1+0.1e^{-t}\\cos(\\pi x)\\cos(\\pi y),\\quad c_*(x,y,t)=1+0.05e^{-2t}\\cos(\\pi x)\\cos(2\\pi y),\\quad\\psi=\\sin(\\pi x)\\sin(\\pi y)/\\pi,\\quad w=(\\partial_y\\psi,-\\partial_x\\psi). Published parameters: {\"case_id\": \"keller-segel-forced-flux\", \"case_input_keys\": [\"KS\", \"KS_source_probes\", \"KS_probe_times\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/KS\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "keller-segel-forced-flux",
          "Keller–Segel：連成流束の製造解",
          "Keller–Segel: a manufactured coupled-flux solution",
          "nma-reference-solution-keller-segel-forced-flux"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Keller–Segel: a manufactured coupled-flux solution",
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
  "id": "nma-reference-solution-keller-segel-forced-flux",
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
    "keller-segel-forced-flux",
    "Keller–Segel：連成流束の製造解",
    "Keller–Segel: a manufactured coupled-flux solution",
    "nma-reference-solution-keller-segel-forced-flux"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Keller–Segel: a manufactured coupled-flux solution",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-keller-segel-forced-flux",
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

# Keller–Segel: a manufactured coupled-flux solution

NaN metadata entry for the reference solution "Keller–Segel: a manufactured coupled-flux solution". On the unit square toT.25,manufacture forcing for n=1+.1e⁻ᵗcosπx cosπy,c=1+.05e⁻²ᵗcosπx cos2πy with divergence-free tangential advection. Dimensionless; manufactured-field coefficients and forcing are fixed in inputs.json. Manufactured forcing and boundary fluxes, with explicit ownership of interior faces and corners. Qualify36source pairs,96cell-state vectors and wrong-sign,omitted-coupling,stale-stage and face-duplication controls. Separate spatial,same-MOL time,positivity and actual stage-ledger outcomes. This authored forced two-field model does not reproduce the full original biological model or demonstrate aggregation, true blow-up or suppression. No clipping is used to manufacture positivity. Model identifier: forced-keller-segel-model. Reference formula: n_t+\nabla\cdot(wn)=D_n\Delta n-\chi\nabla\cdot(n\nabla c)+rn(1-n)+s_n;\quad \tau c_t=D_c\Delta c+\alpha n-\lambda c+s_c;\quad n_*(x,y,t)=1+0.1e^{-t}\cos(\pi x)\cos(\pi y),\quad c_*(x,y,t)=1+0.05e^{-2t}\cos(\pi x)\cos(2\pi y),\quad\psi=\sin(\pi x)\sin(\pi y)/\pi,\quad w=(\partial_y\psi,-\partial_x\psi). Published parameters: {"case_id": "keller-segel-forced-flux", "case_input_keys": ["KS", "KS_source_probes", "KS_probe_times"], "inputs_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/KS", "member": "inputs.json", "registry_group": "biology-space-controls", "sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-keller-segel-forced-flux
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/130
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Keller–Segel：連成流束の製造解



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
