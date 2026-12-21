---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"SHAKE and RATTLE: constraints and momentum ownership\". L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C(q)=\\tfrac12(q^Tq-1)=0;\\quad q_{n+1}=q_n+h p_n+\\tfrac12h^2 f-\\eta_n q_n;\\quad q_n^Tp_n^c=\\frac{\\|q_n-q_{n-1}\\|^2-\\|q_{n+1}-q_n\\|^2}{4h}+\\frac{C_{n+1}-C_{n-1}}{2h}. Published parameters: {\"case_id\": \"shake-rattle-pendulum\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/pendulum\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}."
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
    "legacy_id": "shake-rattle-pendulum",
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
      "en": "SHAKE and RATTLE: constraints and momentum ownership",
      "ja": "SHAKEとRATTLE：拘束と運動量の違い"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution shake-rattle-pendulum. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion.",
          "ja": "L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Author-hosted lecture notes, selected printed page50, SectionV.5, equations5.1–5.3 and Theorem5.1 statement, rendered and visually read. Centered SHAKE momentum and RATTLE final tangency are explicit. The original1977 SHAKE and1983 RATTLE articles remain full-text unread; no full proof review is claimed. Source date: 2011 (date displayed on lecture notes); this is not asserted as the publication year.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "selected-primary-scope",
            "role": "selected-source-formulation",
            "source_year": 2011,
            "title": "Solving Differential Equations on Manifolds",
            "url": "https://www.unige.ch/~hairer/poly-sde-mani.pdf",
            "year_role": "date displayed on lecture notes"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Author-hosted course notes, selected rendered printed pages2,12–13: Verlet kick/drift form, symplectic statement, Lie and symmetric Strang compositions. This does not qualify every state-dependent step rule or the authored coupled resonance experiment. Source date: 2010 (displayed course date); this is not asserted as the publication year.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "selected-primary-scope",
            "role": "selected-source-formulation",
            "source_year": 2010,
            "title": "Lecture2: Symplectic integrators",
            "url": "https://www.unige.ch/~hairer/poly_geoint/week2.pdf",
            "year_role": "displayed course date"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Official Table22.4.1 selected real periods: sn and cn have4K, dn has2K. Version date is not an initial publication date. Common-period reduction and direct-library periodicity qualification are separate from the independent angular DOP853 state comparison. Source date: 2026 (version); this is not asserted as the publication year.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "release_date": "2026-09-15",
            "review_level": "selected-primary-scope",
            "role": "selected-source-formulation",
            "source_year": 2026,
            "title": "DLMF22.4: Periods, Poles, and Zeros",
            "url": "https://dlmf.nist.gov/22.4",
            "version": "1.2.8",
            "year_role": "version"
          }
        ],
        "components": [
          "state",
          "error",
          "invariants or residuals"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "C(q)=\\tfrac12(q^Tq-1)=0;\\quad q_{n+1}=q_n+h p_n+\\tfrac12h^2 f-\\eta_n q_n;\\quad q_n^Tp_n^c=\\frac{\\|q_n-q_{n-1}\\|^2-\\|q_{n+1}-q_n\\|^2}{4h}+\\frac{C_{n+1}-C_{n-1}}{2h}",
        "id": "shake-rattle-pendulum",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "constrained-pendulum",
        "parameters": {
          "case_id": "shake-rattle-pendulum",
          "inputs_sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/pendulum",
            "member": "inputs.json",
            "registry_group": "geometric-controls",
            "sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-geometric-controls/#shake-rattle-pendulum",
          "ja": "/numerical-methods-atlas/ja/read/validation-geometric-controls/#shake-rattle-pendulum"
        },
        "reference_scope": "A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja"
                },
                "id": "high-index-pendulum",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dae",
                  "rk4"
                ],
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "scope": {
                  "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
                  "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja"
                },
                "id": "shake-rattle-pendulum",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "shake",
                  "rattle"
                ],
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "scope": {
                  "en": "Ten fixed pendulum evolutions distinguish position constraints, full-time tangent momentum and interior centered momentum.",
                  "ja": "単振り子の10固定軌道で、位置拘束、全時刻の接線運動量と内部点の中心化運動量を区別します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja"
            },
            "id": "high-index-pendulum",
            "image": {
              "caption": {
                "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts. Drawn from saved arrays. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。 保存配列から作図。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
              },
              "height": 424,
              "sha256": "5c9e7d6c1ffbdaac74b1ffd39702ac14caa6e17bf75d338359671bc5594a91a8",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum-preview.png",
              "width": 1090
            },
            "name": {
              "en": "Constrained planar pendulum",
              "ja": "拘束付き振り子"
            },
            "note": {
              "en": "Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
              "ja": "原著SHAKE/RATTLE本文は未読で、著者講義ノートの選択箇所を確認。有限差分のsymplectic defectは一般証明ではなく、中心化SHAKE速度にRATTLEの接線拘束を要求しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.unige.ch/~hairer/poly-sde-mani.pdf",
          "https://www.unige.ch/~hairer/poly_geoint/week2.pdf",
          "https://dlmf.nist.gov/22.4"
        ],
        "title": {
          "en": "SHAKE and RATTLE: constraints and momentum ownership",
          "ja": "SHAKEとRATTLE：拘束と運動量の違い"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en#shake-rattle-pendulum-en-measurements",
          "ja": "/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja#shake-rattle-pendulum-ja-measurements"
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
        "pointer": "/cases/101",
        "record_sha256": "b09ff1532b730cacff4c0aa66f97f37afc0e4d6e58d63d7c006e41495c4fd364",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-geometric-controls/#shake-rattle-pendulum",
      "ja": "/numerical-methods-atlas/ja/read/validation-geometric-controls/#shake-rattle-pendulum"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"SHAKE and RATTLE: constraints and momentum ownership\". L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C(q)=\\tfrac12(q^Tq-1)=0;\\quad q_{n+1}=q_n+h p_n+\\tfrac12h^2 f-\\eta_n q_n;\\quad q_n^Tp_n^c=\\frac{\\|q_n-q_{n-1}\\|^2-\\|q_{n+1}-q_n\\|^2}{4h}+\\frac{C_{n+1}-C_{n-1}}{2h}. Published parameters: {\"case_id\": \"shake-rattle-pendulum\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/pendulum\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}.",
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
      "title": "SHAKE and RATTLE: constraints and momentum ownership",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-shake-rattle-pendulum"
    },
    "coverage": "Resource metadata for reference-solution shake-rattle-pendulum. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_shake_rattle_pendulum.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-shake-rattle-pendulum-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"SHAKE and RATTLE: constraints and momentum ownership\". L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C(q)=\\tfrac12(q^Tq-1)=0;\\quad q_{n+1}=q_n+h p_n+\\tfrac12h^2 f-\\eta_n q_n;\\quad q_n^Tp_n^c=\\frac{\\|q_n-q_{n-1}\\|^2-\\|q_{n+1}-q_n\\|^2}{4h}+\\frac{C_{n+1}-C_{n-1}}{2h}. Published parameters: {\"case_id\": \"shake-rattle-pendulum\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/pendulum\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "shake-rattle-pendulum",
          "SHAKEとRATTLE：拘束と運動量の違い",
          "SHAKE and RATTLE: constraints and momentum ownership",
          "nma-reference-solution-shake-rattle-pendulum"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SHAKE and RATTLE: constraints and momentum ownership",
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
  "id": "nma-reference-solution-shake-rattle-pendulum",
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
    "shake-rattle-pendulum",
    "SHAKEとRATTLE：拘束と運動量の違い",
    "SHAKE and RATTLE: constraints and momentum ownership",
    "nma-reference-solution-shake-rattle-pendulum"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SHAKE and RATTLE: constraints and momentum ownership",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-shake-rattle-pendulum",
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

# SHAKE and RATTLE: constraints and momentum ownership

NaN metadata entry for the reference solution "SHAKE and RATTLE: constraints and momentum ownership". L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C(q)=\tfrac12(q^Tq-1)=0;\quad q_{n+1}=q_n+h p_n+\tfrac12h^2 f-\eta_n q_n;\quad q_n^Tp_n^c=\frac{\|q_n-q_{n-1}\|^2-\|q_{n+1}-q_n\|^2}{4h}+\frac{C_{n+1}-C_{n-1}}{2h}. Published parameters: {"case_id": "shake-rattle-pendulum", "inputs_sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/pendulum", "member": "inputs.json", "registry_group": "geometric-controls", "sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-shake-rattle-pendulum
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/101
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

SHAKEとRATTLE：拘束と運動量の違い



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
