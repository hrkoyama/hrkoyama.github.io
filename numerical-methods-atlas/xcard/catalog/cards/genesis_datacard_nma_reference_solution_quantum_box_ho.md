---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Small 1D box and quantum harmonic-oscillator eigenpairs\". Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions. Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors. Reference type: analytic. Model identifier: stationary-schrodinger. Reference formula: H_h=-\\frac12D_{xx}+V,\\quad V_{\\rm box}=0,\\quad V_{\\rm HO}=x^2/2;\\quad E_j^{\\rm box}=\\frac{(j\\pi)^2}{2},\\quad u_j=\\sqrt2\\sin(j\\pi x),\\quad\\lambda_{h,j}=2h^{-2}\\sin^2\\left(\\frac{j\\pi}{2M}\\right),\\ h=1/M;\\quad E_n^{\\rm HO}=n+\\frac12,\\quad u_n(x)=\\frac{H_n(x)e^{-x^2/2}}{\\pi^{1/4}\\sqrt{2^nn!}},\\quad u_h=v_h/\\sqrt h. Published parameters: {\"case_id\": \"quantum-box-ho\", \"case_input_keys\": [\"eigen97\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/eigen97\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "quantum-box-ho",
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
      "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
      "ja": "1次元箱型井戸・量子調和振動子"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution quantum-box-ho. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions.",
          "ja": "原子単位、ゼロDirichlet端点、一様内点格子。箱[0,1]とHO[-L,L]です。 1次元模型の原子単位でℏ=m=1、HOはω=1。箱[0,1]とHOの有限区間[-L,L]はいずれも同次Dirichlet。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Earlier same-session R3 selected E7–8,E13–15,E24–35; oscillator/Coulomb normalization and measure. Full chapter/books not audited.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Earlier same-session R3 selected E7–8,E13–15,E24–35; oscillator/Coulomb normalization and measure. Full chapter/books not audited.",
            "review_level": "selected-official-documentation",
            "role": "mathematical-or-numerical-contract",
            "title": "NIST DLMF18.39 Applications in the Physical Sciences",
            "url": "https://dlmf.nist.gov/18.39"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Signature, Hermitian lower-triangle handling, all ascending eigenvalues/normalized columns, LinAlgError and LAPACK syevd/heevd notes.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Signature, Hermitian lower-triangle handling, all ascending eigenvalues/normalized columns, LinAlgError and LAPACK syevd/heevd notes.",
            "review_level": "selected-official-documentation",
            "role": "mathematical-or-numerical-contract",
            "title": "NumPy2.0 numpy.linalg.eigh",
            "url": "https://numpy.org/doc/2.0/reference/generated/numpy.linalg.eigh.html"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "H_h=-\\frac12D_{xx}+V,\\quad V_{\\rm box}=0,\\quad V_{\\rm HO}=x^2/2;\\quad E_j^{\\rm box}=\\frac{(j\\pi)^2}{2},\\quad u_j=\\sqrt2\\sin(j\\pi x),\\quad\\lambda_{h,j}=2h^{-2}\\sin^2\\left(\\frac{j\\pi}{2M}\\right),\\ h=1/M;\\quad E_n^{\\rm HO}=n+\\frac12,\\quad u_n(x)=\\frac{H_n(x)e^{-x^2/2}}{\\pi^{1/4}\\sqrt{2^nn!}},\\quad u_h=v_h/\\sqrt h",
        "id": "quantum-box-ho",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "stationary-schrodinger",
        "parameters": {
          "case_id": "quantum-box-ho",
          "case_input_keys": [
            "eigen97"
          ],
          "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/eigen97",
            "member": "inputs.json",
            "registry_group": "quantum-small",
            "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#quantum-box-ho",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#quantum-box-ho"
        },
        "reference_scope": "Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quantum-box-ho/?lang=ja"
                },
                "id": "quantum-box-ho",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "schrodinger"
                ],
                "name": {
                  "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
                  "ja": "1次元箱型井戸・量子調和振動子"
                },
                "scope": {
                  "en": "Compare low stationary eigenpairs of a1D box and harmonic oscillator, with finite-domain and mesh sensitivity.",
                  "ja": "1次元の箱と量子調和振動子で、低3固有対と有限領域・格子の影響を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quantum-box-ho/?lang=ja"
            },
            "id": "quantum-box-ho",
            "image": {
              "caption": {
                "en": "Compare low stationary eigenpairs of a1D box and harmonic oscillator, with finite-domain and mesh sensitivity. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors.",
                "ja": "1次元の箱と量子調和振動子で、低3固有対と有限領域・格子の影響を比較します。 8回の全固有対計算で824組をraw保存、規格化等の資格判定は選択24組です。節の閾値と位相は診断、HO0.003は固定例の達成目標で証明済み上界ではありません。有限壁と格子感度を相殺から独立に保証しません。"
              },
              "height": 640,
              "sha256": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png",
              "width": 1600
            },
            "name": {
              "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
              "ja": "1次元箱型井戸・量子調和振動子"
            },
            "note": {
              "en": "Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors.",
              "ja": "8回の全固有対計算で824組をraw保存、規格化等の資格判定は選択24組です。節の閾値と位相は診断、HO0.003は固定例の達成目標で証明済み上界ではありません。有限壁と格子感度を相殺から独立に保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://dlmf.nist.gov/18.39",
          "https://numpy.org/doc/2.0/reference/generated/numpy.linalg.eigh.html"
        ],
        "title": {
          "en": "Small 1D box and quantum harmonic-oscillator eigenpairs",
          "ja": "1次元箱型井戸・量子調和振動子"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/quantum-box-ho/?lang=en#quantum-box-ho-en-measurements",
          "ja": "/numerical-methods-atlas/validation/quantum-box-ho/?lang=ja#quantum-box-ho-ja-measurements"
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
        "pointer": "/cases/121",
        "record_sha256": "752c6c3465ff4978163c8032893af9c243753570b2d57ac951a9eec0d8ddd3a5",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#quantum-box-ho",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#quantum-box-ho"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Small 1D box and quantum harmonic-oscillator eigenpairs\". Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions. Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors. Reference type: analytic. Model identifier: stationary-schrodinger. Reference formula: H_h=-\\frac12D_{xx}+V,\\quad V_{\\rm box}=0,\\quad V_{\\rm HO}=x^2/2;\\quad E_j^{\\rm box}=\\frac{(j\\pi)^2}{2},\\quad u_j=\\sqrt2\\sin(j\\pi x),\\quad\\lambda_{h,j}=2h^{-2}\\sin^2\\left(\\frac{j\\pi}{2M}\\right),\\ h=1/M;\\quad E_n^{\\rm HO}=n+\\frac12,\\quad u_n(x)=\\frac{H_n(x)e^{-x^2/2}}{\\pi^{1/4}\\sqrt{2^nn!}},\\quad u_h=v_h/\\sqrt h. Published parameters: {\"case_id\": \"quantum-box-ho\", \"case_input_keys\": [\"eigen97\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/eigen97\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "Small 1D box and quantum harmonic-oscillator eigenpairs",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-quantum-box-ho"
    },
    "coverage": "Resource metadata for reference-solution quantum-box-ho. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_quantum_box_ho.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-quantum-box-ho-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Small 1D box and quantum harmonic-oscillator eigenpairs\". Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions. Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors. Reference type: analytic. Model identifier: stationary-schrodinger. Reference formula: H_h=-\\frac12D_{xx}+V,\\quad V_{\\rm box}=0,\\quad V_{\\rm HO}=x^2/2;\\quad E_j^{\\rm box}=\\frac{(j\\pi)^2}{2},\\quad u_j=\\sqrt2\\sin(j\\pi x),\\quad\\lambda_{h,j}=2h^{-2}\\sin^2\\left(\\frac{j\\pi}{2M}\\right),\\ h=1/M;\\quad E_n^{\\rm HO}=n+\\frac12,\\quad u_n(x)=\\frac{H_n(x)e^{-x^2/2}}{\\pi^{1/4}\\sqrt{2^nn!}},\\quad u_h=v_h/\\sqrt h. Published parameters: {\"case_id\": \"quantum-box-ho\", \"case_input_keys\": [\"eigen97\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/eigen97\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "quantum-box-ho",
          "1次元箱型井戸・量子調和振動子",
          "Small 1D box and quantum harmonic-oscillator eigenpairs",
          "nma-reference-solution-quantum-box-ho"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Small 1D box and quantum harmonic-oscillator eigenpairs",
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
  "id": "nma-reference-solution-quantum-box-ho",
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
    "quantum-box-ho",
    "1次元箱型井戸・量子調和振動子",
    "Small 1D box and quantum harmonic-oscillator eigenpairs",
    "nma-reference-solution-quantum-box-ho"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Small 1D box and quantum harmonic-oscillator eigenpairs",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-quantum-box-ho",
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

# Small 1D box and quantum harmonic-oscillator eigenpairs

NaN metadata entry for the reference solution "Small 1D box and quantum harmonic-oscillator eigenpairs". Finite Dirichlet boxes and central differences; whole-line HO formulas do not isolate finite-wall error. Node counts diagnostic until forward sign qualification. Atomic model units hbar=m=1 and HO omega=1. The box[0,1] and finite HO[-L,L] domains both use homogeneous Dirichlet conditions. Compare a stable Decimal box spectrum, continuum profiles, native normalization, orthogonality, residuals and reflection parity; report nodes and tail signs separately. Eight full solves save824raw pairs; qualification applies to24selected pairs. Thresholded nodes/phase are diagnostics. HO0.003 is a met fixed-case goal, not a proved bound; finite-wall/mesh sensitivities do not certify separate errors. Reference type: analytic. Model identifier: stationary-schrodinger. Reference formula: H_h=-\frac12D_{xx}+V,\quad V_{\rm box}=0,\quad V_{\rm HO}=x^2/2;\quad E_j^{\rm box}=\frac{(j\pi)^2}{2},\quad u_j=\sqrt2\sin(j\pi x),\quad\lambda_{h,j}=2h^{-2}\sin^2\left(\frac{j\pi}{2M}\right),\ h=1/M;\quad E_n^{\rm HO}=n+\frac12,\quad u_n(x)=\frac{H_n(x)e^{-x^2/2}}{\pi^{1/4}\sqrt{2^nn!}},\quad u_h=v_h/\sqrt h. Published parameters: {"case_id": "quantum-box-ho", "case_input_keys": ["eigen97"], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/eigen97", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-quantum-box-ho
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/121
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

1次元箱型井戸・量子調和振動子



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
