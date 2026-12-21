---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Uniform pressure and acoustics: particle-layout effects in SPH/GSPH\". GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority. Reference type: analytic. Model identifier: euler. Reference formula: \\rho=1+A\\sin[2\\pi(x-t)],\\quad v=A\\sin[2\\pi(x-t)],\\quad p=1/\\gamma+A\\sin[2\\pi(x-t)]; A=10^{-3},\\quad c=1,\\quad\\text{linearized reference only; nonlinear remainder }O(A^2). Published parameters: {\"case_id\": \"sph-pressure-acoustics\", \"input_binding\": {\"json_pointer\": \"/groups/particle-gsph/cases/1\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "sph-pressure-acoustics",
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
      "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
      "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution sph-pressure-acoustics. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
          "ja": "t=0.2、位置を揺らした128粒子のGSPHです。初期kernel再構成誤差は0.011834に達し、音波振幅0.001を上回って左の密度波形に残ります。右図はその初期誤差です。合格条件は基本Fourierモードの位相・振幅と固定した保存検査であり、各点の高精度や一般的な優位性ではありません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "full_text_read_by_integration_author": false,
            "note": "Author PDF selected passages in sections3.1.1/3.2/3.3/3.4 and4.1, equations48–52,66–67,79–85,94 and Figure6 caption. No new whole-paper audit. Gaussian convolution overlap, variableh approximation and matched pair energy are distinguished from substituting star pressure into ordinarySPH. Draft will use the linear specific-volume overlap and first-order pair reconstruction, not the paper cubic/MUSCL production variant. Variableh is the paper approximate formulation, not a rigorous grad-h variationalSPH scheme.",
            "read_scope": "Author PDF selected passages in sections3.1.1/3.2/3.3/3.4 and4.1, equations48–52,66–67,79–85,94 and Figure6 caption. No new whole-paper audit. Gaussian convolution overlap, variableh approximation and matched pair energy are distinguished from substituting star pressure into ordinarySPH.",
            "review_level": "selected-original-author-paper-sections-and-equations",
            "role": "numerical-method",
            "title": "Reformulation of Smoothed Particle Hydrodynamics with Riemann Solver",
            "url": "https://arxiv.org/pdf/astro-ph/0206401"
          },
          {
            "note": "Authored stationary/linearized identity and actual saved-array qualification only; not a newly read original-paper derivation.",
            "role": "atlas-derived-reference",
            "title": "Atlas fixed formula and stored result",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json"
          }
        ],
        "components": [
          "density",
          "pressure",
          "velocity"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "\\rho=1+A\\sin[2\\pi(x-t)],\\quad v=A\\sin[2\\pi(x-t)],\\quad p=1/\\gamma+A\\sin[2\\pi(x-t)]; A=10^{-3},\\quad c=1,\\quad\\text{linearized reference only; nonlinear remainder }O(A^2)",
        "id": "sph-pressure-acoustics",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "euler",
        "parameters": {
          "case_id": "sph-pressure-acoustics",
          "input_binding": {
            "json_pointer": "/groups/particle-gsph/cases/1",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#sph-pressure-acoustics",
          "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#sph-pressure-acoustics"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_execution_scope": {
            "en": "GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
            "ja": "GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
          },
          "input_binding": {
            "json_pointer": "/groups/particle-gsph/cases/1",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          },
          "model_relation": "Exact continuous reference for its stated model; linearized acoustics is not an exact nonlinear Euler solution.",
          "sampling": "Exact constant-pressure equilibrium and an analytic solution of the linearized acoustic model, not an exact finite-amplitude nonlinear Euler wave. Retain distinct initial kernel error and the O(A^2) model remainder; phase/amplitude criteria use only the fundamental Fourier mode."
        },
        "reference_scope": "GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja"
                },
                "id": "sph-pressure-acoustics",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "gsph",
                  "sph"
                ],
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "scope": {
                  "en": "Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim.",
                  "ja": "規則・摂動粒子の一様圧力と小振幅音波について、初期カーネル誤差と時間発展誤差を区別する。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=ja"
            },
            "id": "sph-pressure-acoustics",
            "image": {
              "caption": {
                "en": "Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim. GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                "ja": "規則・摂動粒子の一様圧力と小振幅音波について、初期カーネル誤差と時間発展誤差を区別する。 GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
              },
              "height": 555,
              "sha256": "1eae2a6441afcc1fe5adbeb9d84b7b0cc0bc4ca117bf75f14be5a49cd617740e",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/sph-pressure-acoustics.png",
              "width": 1650
            },
            "name": {
              "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
              "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
            },
            "note": {
              "en": "Bind the fixed-input formula, reference, figure and executable code. GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
              "ja": "固定入力の式・参照・図と実行コードを対応付けます。 GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/astro-ph/0206401",
          "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json"
        ],
        "title": {
          "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
          "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en#sph-pressure-acoustics-en-measurements",
          "ja": "/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja#sph-pressure-acoustics-ja-measurements"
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
        "pointer": "/cases/137",
        "record_sha256": "9f50b57716acfd74f67f39b5c26fa2646cd7c2e5791648f8fce074d771769c5b",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#sph-pressure-acoustics",
      "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#sph-pressure-acoustics"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Uniform pressure and acoustics: particle-layout effects in SPH/GSPH\". GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority. Reference type: analytic. Model identifier: euler. Reference formula: \\rho=1+A\\sin[2\\pi(x-t)],\\quad v=A\\sin[2\\pi(x-t)],\\quad p=1/\\gamma+A\\sin[2\\pi(x-t)]; A=10^{-3},\\quad c=1,\\quad\\text{linearized reference only; nonlinear remainder }O(A^2). Published parameters: {\"case_id\": \"sph-pressure-acoustics\", \"input_binding\": {\"json_pointer\": \"/groups/particle-gsph/cases/1\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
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
      "title": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sph-pressure-acoustics"
    },
    "coverage": "Resource metadata for reference-solution sph-pressure-acoustics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_sph_pressure_acoustics.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-sph-pressure-acoustics-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Uniform pressure and acoustics: particle-layout effects in SPH/GSPH\". GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority. Reference type: analytic. Model identifier: euler. Reference formula: \\rho=1+A\\sin[2\\pi(x-t)],\\quad v=A\\sin[2\\pi(x-t)],\\quad p=1/\\gamma+A\\sin[2\\pi(x-t)]; A=10^{-3},\\quad c=1,\\quad\\text{linearized reference only; nonlinear remainder }O(A^2). Published parameters: {\"case_id\": \"sph-pressure-acoustics\", \"input_binding\": {\"json_pointer\": \"/groups/particle-gsph/cases/1\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "sph-pressure-acoustics",
          "一様圧力と線形音波：SPH/GSPHの粒子配置依存",
          "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
          "nma-reference-solution-sph-pressure-acoustics"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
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
  "id": "nma-reference-solution-sph-pressure-acoustics",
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
    "sph-pressure-acoustics",
    "一様圧力と線形音波：SPH/GSPHの粒子配置依存",
    "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
    "nma-reference-solution-sph-pressure-acoustics"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sph-pressure-acoustics",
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

# Uniform pressure and acoustics: particle-layout effects in SPH/GSPH

NaN metadata entry for the reference solution "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH". GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority. Reference type: analytic. Model identifier: euler. Reference formula: \rho=1+A\sin[2\pi(x-t)],\quad v=A\sin[2\pi(x-t)],\quad p=1/\gamma+A\sin[2\pi(x-t)]; A=10^{-3},\quad c=1,\quad\text{linearized reference only; nonlinear remainder }O(A^2). Published parameters: {"case_id": "sph-pressure-acoustics", "input_binding": {"json_pointer": "/groups/particle-gsph/cases/1", "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-sph-pressure-acoustics
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/137
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

一様圧力と線形音波：SPH/GSPHの粒子配置依存



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
