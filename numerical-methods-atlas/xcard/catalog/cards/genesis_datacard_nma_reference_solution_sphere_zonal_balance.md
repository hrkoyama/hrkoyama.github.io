---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Time evolution of axisymmetric spherical shallow-water balance\". Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Reference type: analytic. Model identifier: spherical-shallow-water. Reference formula: h_t+\\frac{\\partial_\\phi(hv\\cos\\phi)}{a\\cos\\phi}=0,\\quad u_t+\\frac va u_\\phi-(2\\Omega\\sin\\phi+u\\tan\\phi/a)v=0; v_t+\\frac va v_\\phi+(2\\Omega\\sin\\phi+u\\tan\\phi/a)u+\\frac ga h_\\phi=0; u=u_0\\cos\\phi,\\quad v=0,\\quad h=h_0-\\frac{a\\Omega u_0+u_0^2/2}{g}\\sin^2\\phi. Published parameters: {\"case_id\": \"sphere-zonal-balance\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/2\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "sphere-zonal-balance",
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
      "en": "Time evolution of axisymmetric spherical shallow-water balance",
      "ja": "球面浅水波の軸対称定常釣合いを時間積分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution sphere-zonal-balance. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
          "ja": "a=g=1、Ω=2、u0=0.5、h0=10の無次元軸対称部分問題です。中心差分のprimitive運動量、有限体積の質量、RK4で実際に時間発展させます。標準地球パラメータ、多次元の全球浅水コア、離散厳密釣合い、渦位保存の主張は含みません。"
        },
        "bounds": [
          [
            -1.5707963267948966,
            1.5707963267948966
          ]
        ],
        "citations": [
          {
            "full_text_read_by_integration_author": false,
            "note": "DOE/ORNL1991 author-report bibliography/abstract and suite identity. FullPDF/page fetch timed out; do not mark original equation read. Primary author implementation/formula confirmation still required before claiming exactstandard W92 parameterreproduction.",
            "read_scope": "DOE/ORNL1991 author-report bibliography/abstract and suite identity. FullPDF/page fetch timed out; do not mark original equation read.",
            "review_level": "author-report-bibliography-and-abstract-original-formulas-unread",
            "role": "original-problem-suite",
            "title": "A standard test set for numerical approximations to the shallow water equations in spherical geometry",
            "url": "https://digital.library.unt.edu/ark:/67531/metadc1069483/"
          },
          {
            "note": "Authored stationary/linearized identity and actual saved-array qualification only; not a newly read original-paper derivation.",
            "role": "atlas-derived-reference",
            "title": "Atlas fixed formula and stored result",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json"
          }
        ],
        "components": [
          "h",
          "u",
          "v"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "h_t+\\frac{\\partial_\\phi(hv\\cos\\phi)}{a\\cos\\phi}=0,\\quad u_t+\\frac va u_\\phi-(2\\Omega\\sin\\phi+u\\tan\\phi/a)v=0; v_t+\\frac va v_\\phi+(2\\Omega\\sin\\phi+u\\tan\\phi/a)u+\\frac ga h_\\phi=0; u=u_0\\cos\\phi,\\quad v=0,\\quad h=h_0-\\frac{a\\Omega u_0+u_0^2/2}{g}\\sin^2\\phi",
        "id": "sphere-zonal-balance",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "spherical-shallow-water",
        "parameters": {
          "case_id": "sphere-zonal-balance",
          "input_binding": {
            "json_pointer": "/groups/continuum-moving/cases/2",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#sphere-zonal-balance",
          "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#sphere-zonal-balance"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_execution_scope": {
            "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
            "ja": "a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
          },
          "input_binding": {
            "json_pointer": "/groups/continuum-moving/cases/2",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          },
          "model_relation": "Continuous reference distinguished from the finite discretization.",
          "sampling": "Pointwise stationary h,u,v at latitude-band centers in a one-coordinate axisymmetric reduction; finite-volume band mass weights. Continuous analytic balance is distinct from the measured discrete residual."
        },
        "reference_scope": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja"
                },
                "id": "sphere-zonal-balance",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "scope": {
                  "en": "NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.",
                  "ja": "球面浅水波の軸対称な無次元定常状態を実際に時間積分し、釣合い残差と格子依存を分ける。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=ja"
            },
            "id": "sphere-zonal-balance",
            "image": {
              "caption": {
                "en": "NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim. Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                "ja": "球面浅水波の軸対称な無次元定常状態を実際に時間積分し、釣合い残差と格子依存を分ける。 a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
              },
              "height": 540,
              "sha256": "74876bf29005e8968fe5c5fe51157d0be99f57cc76c18da88e663ad85ae061c6",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/sphere-zonal-balance.png",
              "width": 1800
            },
            "name": {
              "en": "Time evolution of axisymmetric spherical shallow-water balance",
              "ja": "球面浅水波の軸対称定常釣合いを時間積分"
            },
            "note": {
              "en": "Bind the fixed-input formula, reference, figure and executable code. Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
              "ja": "固定入力の式・参照・図と実行コードを対応付けます。 a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://digital.library.unt.edu/ark:/67531/metadc1069483/",
          "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json"
        ],
        "title": {
          "en": "Time evolution of axisymmetric spherical shallow-water balance",
          "ja": "球面浅水波の軸対称定常釣合いを時間積分"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=en#sphere-zonal-balance-en-measurements",
          "ja": "/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja#sphere-zonal-balance-ja-measurements"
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
        "pointer": "/cases/135",
        "record_sha256": "7cea3b5b672ddae5a9127422655fdcf6ed03ae244d51b0d7e04b20037ff3a777",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#sphere-zonal-balance",
      "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#sphere-zonal-balance"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Time evolution of axisymmetric spherical shallow-water balance\". Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Reference type: analytic. Model identifier: spherical-shallow-water. Reference formula: h_t+\\frac{\\partial_\\phi(hv\\cos\\phi)}{a\\cos\\phi}=0,\\quad u_t+\\frac va u_\\phi-(2\\Omega\\sin\\phi+u\\tan\\phi/a)v=0; v_t+\\frac va v_\\phi+(2\\Omega\\sin\\phi+u\\tan\\phi/a)u+\\frac ga h_\\phi=0; u=u_0\\cos\\phi,\\quad v=0,\\quad h=h_0-\\frac{a\\Omega u_0+u_0^2/2}{g}\\sin^2\\phi. Published parameters: {\"case_id\": \"sphere-zonal-balance\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/2\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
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
      "title": "Time evolution of axisymmetric spherical shallow-water balance",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sphere-zonal-balance"
    },
    "coverage": "Resource metadata for reference-solution sphere-zonal-balance. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_sphere_zonal_balance.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-sphere-zonal-balance-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Time evolution of axisymmetric spherical shallow-water balance\". Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Reference type: analytic. Model identifier: spherical-shallow-water. Reference formula: h_t+\\frac{\\partial_\\phi(hv\\cos\\phi)}{a\\cos\\phi}=0,\\quad u_t+\\frac va u_\\phi-(2\\Omega\\sin\\phi+u\\tan\\phi/a)v=0; v_t+\\frac va v_\\phi+(2\\Omega\\sin\\phi+u\\tan\\phi/a)u+\\frac ga h_\\phi=0; u=u_0\\cos\\phi,\\quad v=0,\\quad h=h_0-\\frac{a\\Omega u_0+u_0^2/2}{g}\\sin^2\\phi. Published parameters: {\"case_id\": \"sphere-zonal-balance\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/2\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "sphere-zonal-balance",
          "球面浅水波の軸対称定常釣合いを時間積分",
          "Time evolution of axisymmetric spherical shallow-water balance",
          "nma-reference-solution-sphere-zonal-balance"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Time evolution of axisymmetric spherical shallow-water balance",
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
  "id": "nma-reference-solution-sphere-zonal-balance",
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
    "sphere-zonal-balance",
    "球面浅水波の軸対称定常釣合いを時間積分",
    "Time evolution of axisymmetric spherical shallow-water balance",
    "nma-reference-solution-sphere-zonal-balance"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Time evolution of axisymmetric spherical shallow-water balance",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sphere-zonal-balance",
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

# Time evolution of axisymmetric spherical shallow-water balance

NaN metadata entry for the reference solution "Time evolution of axisymmetric spherical shallow-water balance". Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Reference type: analytic. Model identifier: spherical-shallow-water. Reference formula: h_t+\frac{\partial_\phi(hv\cos\phi)}{a\cos\phi}=0,\quad u_t+\frac va u_\phi-(2\Omega\sin\phi+u\tan\phi/a)v=0; v_t+\frac va v_\phi+(2\Omega\sin\phi+u\tan\phi/a)u+\frac ga h_\phi=0; u=u_0\cos\phi,\quad v=0,\quad h=h_0-\frac{a\Omega u_0+u_0^2/2}{g}\sin^2\phi. Published parameters: {"case_id": "sphere-zonal-balance", "input_binding": {"json_pointer": "/groups/continuum-moving/cases/2", "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-sphere-zonal-balance
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/135
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

球面浅水波の軸対称定常釣合いを時間積分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
