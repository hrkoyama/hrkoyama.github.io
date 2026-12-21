---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Finite-Kn hard-sphere Fourier heat conduction\". H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary wall packet18pytest/14runs/117gates PASS. This case uses4whole-run seeds plus separate fixed-weight grid,particle-weight and timestep companions. Four-seed t95 df3 is separate from3SE precision gates; no iid particle/time/bin inference or spatial-order claim. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {\"SPARTA_commit\": \"1ae18f3646e7c89f86e965f0f3c13fcc5f32e399\", \"T0\": 1, \"kB\": 1, \"m\": 1, \"n0\": 1, \"primary_independent_seeds\": 4, \"primary_t95_df\": 3, \"reference_configurations\": [\"base\", \"fine_grid\", \"half_dt\"], \"reference_seeds\": [931001, 931002, 931003, 931004], \"reference_t95_df\": 3, \"sigma\": \"1/sqrt(2)\"}."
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
    "legacy_id": "dsmc-fourier",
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
      "en": "Finite-Kn hard-sphere Fourier heat conduction",
      "ja": "硬球DSMCの有限Kn Fourier熱伝導"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution dsmc-fourier. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs.",
          "ja": "1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。静止壁、左温度1・右2。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
        },
        "bounds": [
          [
            0,
            2
          ]
        ],
        "citations": [
          {
            "note": "Actual selected source read: collide_vss,update constants,cell moment/flux definitions and boundary commands. Source archive/license/hash/build and all native inputs/raw outputs retained persistently; public cache and reproduction instructions provided.",
            "role": "executed-independent-reference-implementation",
            "title": "SPARTA official source, pinned commit1ae18f3646e7c89f86e965f0f3c13fcc5f32e399, unmodified serial mac target",
            "url": "https://github.com/sparta/sparta/tree/1ae18f3646e7c89f86e965f0f3c13fcc5f32e399"
          },
          {
            "note": "Read selected HS/VSS parameter relations, physical collision candidates, diffuse wall and incoming flux conventions. Bird1994 original book was not read; no full-original-book verification claim.",
            "role": "collision-and-boundary-conventions",
            "title": "SPARTA official collide/surf_collide/fix emit-face documentation",
            "url": "https://sparta.github.io/doc/collide.html"
          }
        ],
        "components": [
          "number density",
          "velocity3",
          "temperature",
          "normal/shear molecular stress",
          "heat flux"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments.",
        "id": "dsmc-fourier",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "hard-sphere-boltzmann",
        "parameters": {
          "SPARTA_commit": "1ae18f3646e7c89f86e965f0f3c13fcc5f32e399",
          "T0": 1,
          "kB": 1,
          "m": 1,
          "n0": 1,
          "primary_independent_seeds": 4,
          "primary_t95_df": 3,
          "reference_configurations": [
            "base",
            "fine_grid",
            "half_dt"
          ],
          "reference_seeds": [
            931001,
            931002,
            931003,
            931004
          ],
          "reference_t95_df": 3,
          "sigma": "1/sqrt(2)"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-dsmc-wall/#dsmc-fourier",
          "ja": "/numerical-methods-atlas/ja/read/validation-dsmc-wall/#dsmc-fourier"
        },
        "reference_scope": "Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary wall packet18pytest/14runs/117gates PASS. This case uses4whole-run seeds plus separate fixed-weight grid,particle-weight and timestep companions. Four-seed t95 df3 is separate from3SE precision gates; no iid particle/time/bin inference or spatial-order claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja"
                },
                "id": "dsmc-fourier",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "scope": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=ja"
            },
            "id": "dsmc-fourier",
            "image": {
              "caption": {
                "en": "Actual saved particle position-velocity histograms; phase space of1D position and molecular velocity,not2D physical flow.",
                "ja": "保存した実粒子の位置–速度ヒストグラム。1次元位置と分子速度の位相空間であり、2D物理流れではありません。"
              },
              "height": 704,
              "sha256": "87bfad63ef3230c67e56fb2c6e252f69075f311e2af565a363584461a2039a2a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier-preview.png",
              "width": 2176
            },
            "name": {
              "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
              "ja": "硬球DSMCの有限Kn Fourier熱伝導"
            },
            "note": {
              "en": "Finite-particle finite-grid independent stochastic reference,empirically qualified; no rigorous continuum bound,linear-response/general-DSMC/VHS or spatial-order claim. AtKn.5,continuum straight/no-slip profiles are not exact. Saved phase space is not a2D physical flow.",
              "ja": "有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://github.com/sparta/sparta/tree/1ae18f3646e7c89f86e965f0f3c13fcc5f32e399",
          "https://sparta.github.io/doc/collide.html",
          "https://sparta.github.io/doc/surf_collide.html"
        ],
        "title": {
          "en": "Finite-Kn hard-sphere Fourier heat conduction",
          "ja": "硬球DSMCの有限Kn Fourier熱伝導"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/dsmc-fourier/?lang=en#dsmc-fourier-en-measurements",
          "ja": "/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja#dsmc-fourier-ja-measurements"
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
        "pointer": "/cases/58",
        "record_sha256": "4278d5186bfdc2c86746bac1fffe4825b34acaa9786a90187a8af3fac1241af0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-dsmc-wall/#dsmc-fourier",
      "ja": "/numerical-methods-atlas/ja/read/validation-dsmc-wall/#dsmc-fourier"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Finite-Kn hard-sphere Fourier heat conduction\". H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary wall packet18pytest/14runs/117gates PASS. This case uses4whole-run seeds plus separate fixed-weight grid,particle-weight and timestep companions. Four-seed t95 df3 is separate from3SE precision gates; no iid particle/time/bin inference or spatial-order claim. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {\"SPARTA_commit\": \"1ae18f3646e7c89f86e965f0f3c13fcc5f32e399\", \"T0\": 1, \"kB\": 1, \"m\": 1, \"n0\": 1, \"primary_independent_seeds\": 4, \"primary_t95_df\": 3, \"reference_configurations\": [\"base\", \"fine_grid\", \"half_dt\"], \"reference_seeds\": [931001, 931002, 931003, 931004], \"reference_t95_df\": 3, \"sigma\": \"1/sqrt(2)\"}.",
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
      "title": "Finite-Kn hard-sphere Fourier heat conduction",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-dsmc-fourier"
    },
    "coverage": "Resource metadata for reference-solution dsmc-fourier. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_dsmc_fourier.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-dsmc-fourier-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Finite-Kn hard-sphere Fourier heat conduction\". H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary wall packet18pytest/14runs/117gates PASS. This case uses4whole-run seeds plus separate fixed-weight grid,particle-weight and timestep companions. Four-seed t95 df3 is separate from3SE precision gates; no iid particle/time/bin inference or spatial-order claim. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {\"SPARTA_commit\": \"1ae18f3646e7c89f86e965f0f3c13fcc5f32e399\", \"T0\": 1, \"kB\": 1, \"m\": 1, \"n0\": 1, \"primary_independent_seeds\": 4, \"primary_t95_df\": 3, \"reference_configurations\": [\"base\", \"fine_grid\", \"half_dt\"], \"reference_seeds\": [931001, 931002, 931003, 931004], \"reference_t95_df\": 3, \"sigma\": \"1/sqrt(2)\"}.",
        "keywords": [
          "reference-solution",
          "dsmc-fourier",
          "硬球DSMCの有限Kn Fourier熱伝導",
          "Finite-Kn hard-sphere Fourier heat conduction",
          "nma-reference-solution-dsmc-fourier"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Finite-Kn hard-sphere Fourier heat conduction",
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
  "id": "nma-reference-solution-dsmc-fourier",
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
    "dsmc-fourier",
    "硬球DSMCの有限Kn Fourier熱伝導",
    "Finite-Kn hard-sphere Fourier heat conduction",
    "nma-reference-solution-dsmc-fourier"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Finite-Kn hard-sphere Fourier heat conduction",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-dsmc-fourier",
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

# Finite-Kn hard-sphere Fourier heat conduction

NaN metadata entry for the reference solution "Finite-Kn hard-sphere Fourier heat conduction". H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary wall packet18pytest/14runs/117gates PASS. This case uses4whole-run seeds plus separate fixed-weight grid,particle-weight and timestep companions. Four-seed t95 df3 is separate from3SE precision gates; no iid particle/time/bin inference or spatial-order claim. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {"SPARTA_commit": "1ae18f3646e7c89f86e965f0f3c13fcc5f32e399", "T0": 1, "kB": 1, "m": 1, "n0": 1, "primary_independent_seeds": 4, "primary_t95_df": 3, "reference_configurations": ["base", "fine_grid", "half_dt"], "reference_seeds": [931001, 931002, 931003, 931004], "reference_t95_df": 3, "sigma": "1/sqrt(2)"}.

## Identity and scope

- Card ID: nma-reference-solution-dsmc-fourier
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/58
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

硬球DSMCの有限Kn Fourier熱伝導



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
