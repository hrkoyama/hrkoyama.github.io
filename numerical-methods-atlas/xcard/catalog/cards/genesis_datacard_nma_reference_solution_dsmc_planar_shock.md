---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Mach2 planar hard-sphere shock\". Monatomic gamma5/3,M1=2, RH inflow/outflow reservoirs at x0/16. Reference lambda2/lambda1=7/16; no profile shifting or shock pinning. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary R3 retains the original4seed labels and adds the next8,12independent runs plus3separate companions.20pytest/15runs/129gates PASS under unchanged numeric criteria; both earlier failed full attempts retained. Uniform-permutation/stable-cell matching has the same ideal pair law,not bit-identical RNG trajectories. Unbiased rounded macro arrivals reduce sampling variance; Poisson number statistics and thermodynamic fluctuations are outside scope. Primary t95 df11 and reference4seed df3 are descriptive intervals,not global adaptive95%coverage. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {\"SPARTA_commit\": \"1ae18f3646e7c89f86e965f0f3c13fcc5f32e399\", \"T0\": 1, \"kB\": 1, \"m\": 1, \"n0\": 1, \"primary_independent_seeds\": 12, \"primary_t95_df\": 11, \"reference_configurations\": [\"base\", \"fine_grid\", \"half_dt\"], \"reference_seeds\": [931001, 931002, 931003, 931004], \"reference_t95_df\": 3, \"sigma\": \"1/sqrt(2)\"}."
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
    "legacy_id": "dsmc-planar-shock",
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
      "en": "Mach2 planar hard-sphere shock",
      "ja": "硬球DSMCのMach2平面衝撃波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution dsmc-planar-shock. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Monatomic gamma5/3,M1=2, RH inflow/outflow reservoirs at x0/16. Reference lambda2/lambda1=7/16; no profile shifting or shock pinning. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs.",
          "ja": "1次元位置・3次元速度、単原子硬球。Mach2、区間[0,16]、RHの開境界reservoir。192セル、粒子重み1/192、dt=.01、burn20/sample20、12seed。 各群20pytestを事前固定。新しい固定計算は15本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 群の判定は既存81項目を保持し、新8計算の48項目を追加した129項目です。primary t95はdf11、独立参照4seedはdf3です。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。RHは遠方状態・流束だけの参照で、内部構造の厳密解ではありません。図は保存した粒子位相空間であり、2D物理流れではありません。"
        },
        "bounds": [
          [
            0,
            16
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
        "id": "dsmc-planar-shock",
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
          "primary_independent_seeds": 12,
          "primary_t95_df": 11,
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
          "en": "/numerical-methods-atlas/en/read/validation-dsmc-shock/#dsmc-planar-shock",
          "ja": "/numerical-methods-atlas/ja/read/validation-dsmc-shock/#dsmc-planar-shock"
        },
        "reference_scope": "Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary R3 retains the original4seed labels and adds the next8,12independent runs plus3separate companions.20pytest/15runs/129gates PASS under unchanged numeric criteria; both earlier failed full attempts retained. Uniform-permutation/stable-cell matching has the same ideal pair law,not bit-identical RNG trajectories. Unbiased rounded macro arrivals reduce sampling variance; Poisson number statistics and thermodynamic fluctuations are outside scope. Primary t95 df11 and reference4seed df3 are descriptive intervals,not global adaptive95%coverage.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-planar-shock/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-planar-shock/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=ja"
                },
                "id": "dsmc-planar-shock",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dsmc-shock/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC Mach2 planar shock",
                  "ja": "硬球DSMCのMach2平面衝撃波"
                },
                "scope": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dsmc-shock/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-planar-shock/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-planar-shock/?lang=ja"
            },
            "id": "dsmc-planar-shock",
            "image": {
              "caption": {
                "en": "Actual saved particle position-velocity histograms; phase space of1D position and molecular velocity,not2D physical flow.",
                "ja": "保存した実粒子の位置–速度ヒストグラム。1次元位置と分子速度の位相空間であり、2D物理流れではありません。"
              },
              "height": 704,
              "sha256": "89e25d3088c177ac0cb027fe58f02627b049626d0198bda02abc0eb6fec6555c",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock-preview.png",
              "width": 2176
            },
            "name": {
              "en": "Hard-sphere DSMC Mach2 planar shock",
              "ja": "硬球DSMCのMach2平面衝撃波"
            },
            "note": {
              "en": "Finite-particle finite-grid independent stochastic reference,empirically qualified; no rigorous continuum bound,linear-response/general-DSMC/VHS or spatial-order claim. RH validates far states/full fluxes,not an exact internal shock profile. Saved phase space is not a2D physical flow.",
              "ja": "有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。RHは遠方状態・流束だけの参照で、内部構造の厳密解ではありません。図は保存した粒子位相空間であり、2D物理流れではありません。"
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
          "en": "Mach2 planar hard-sphere shock",
          "ja": "硬球DSMCのMach2平面衝撃波"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=en#dsmc-planar-shock-en-measurements",
          "ja": "/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=ja#dsmc-planar-shock-ja-measurements"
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
        "pointer": "/cases/59",
        "record_sha256": "5b17aba019ac8edb17ce7d9f01d6af3123410944c3102f0051feb6f9a959255e",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-dsmc-shock/#dsmc-planar-shock",
      "ja": "/numerical-methods-atlas/ja/read/validation-dsmc-shock/#dsmc-planar-shock"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Mach2 planar hard-sphere shock\". Monatomic gamma5/3,M1=2, RH inflow/outflow reservoirs at x0/16. Reference lambda2/lambda1=7/16; no profile shifting or shock pinning. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary R3 retains the original4seed labels and adds the next8,12independent runs plus3separate companions.20pytest/15runs/129gates PASS under unchanged numeric criteria; both earlier failed full attempts retained. Uniform-permutation/stable-cell matching has the same ideal pair law,not bit-identical RNG trajectories. Unbiased rounded macro arrivals reduce sampling variance; Poisson number statistics and thermodynamic fluctuations are outside scope. Primary t95 df11 and reference4seed df3 are descriptive intervals,not global adaptive95%coverage. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {\"SPARTA_commit\": \"1ae18f3646e7c89f86e965f0f3c13fcc5f32e399\", \"T0\": 1, \"kB\": 1, \"m\": 1, \"n0\": 1, \"primary_independent_seeds\": 12, \"primary_t95_df\": 11, \"reference_configurations\": [\"base\", \"fine_grid\", \"half_dt\"], \"reference_seeds\": [931001, 931002, 931003, 931004], \"reference_t95_df\": 3, \"sigma\": \"1/sqrt(2)\"}.",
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
      "title": "Mach2 planar hard-sphere shock",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-dsmc-planar-shock"
    },
    "coverage": "Resource metadata for reference-solution dsmc-planar-shock. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_dsmc_planar_shock.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-dsmc-planar-shock-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Mach2 planar hard-sphere shock\". Monatomic gamma5/3,M1=2, RH inflow/outflow reservoirs at x0/16. Reference lambda2/lambda1=7/16; no profile shifting or shock pinning. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary R3 retains the original4seed labels and adds the next8,12independent runs plus3separate companions.20pytest/15runs/129gates PASS under unchanged numeric criteria; both earlier failed full attempts retained. Uniform-permutation/stable-cell matching has the same ideal pair law,not bit-identical RNG trajectories. Unbiased rounded macro arrivals reduce sampling variance; Poisson number statistics and thermodynamic fluctuations are outside scope. Primary t95 df11 and reference4seed df3 are descriptive intervals,not global adaptive95%coverage. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {\"SPARTA_commit\": \"1ae18f3646e7c89f86e965f0f3c13fcc5f32e399\", \"T0\": 1, \"kB\": 1, \"m\": 1, \"n0\": 1, \"primary_independent_seeds\": 12, \"primary_t95_df\": 11, \"reference_configurations\": [\"base\", \"fine_grid\", \"half_dt\"], \"reference_seeds\": [931001, 931002, 931003, 931004], \"reference_t95_df\": 3, \"sigma\": \"1/sqrt(2)\"}.",
        "keywords": [
          "reference-solution",
          "dsmc-planar-shock",
          "硬球DSMCのMach2平面衝撃波",
          "Mach2 planar hard-sphere shock",
          "nma-reference-solution-dsmc-planar-shock"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mach2 planar hard-sphere shock",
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
  "id": "nma-reference-solution-dsmc-planar-shock",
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
    "dsmc-planar-shock",
    "硬球DSMCのMach2平面衝撃波",
    "Mach2 planar hard-sphere shock",
    "nma-reference-solution-dsmc-planar-shock"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mach2 planar hard-sphere shock",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-dsmc-planar-shock",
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

# Mach2 planar hard-sphere shock

NaN metadata entry for the reference solution "Mach2 planar hard-sphere shock". Monatomic gamma5/3,M1=2, RH inflow/outflow reservoirs at x0/16. Reference lambda2/lambda1=7/16; no profile shifting or shock pinning. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Genuine independently evolved SPARTA HS finite-grid stochastic fields;36fixed reference runs across3cases and87qualifiers passed on the first attempt. Grid/time/seed precision and stationary block/centroid diagnostics qualified. Moment/statistical arithmetic is shared explicitly; evolution/collision/boundary implementations are independent. Empirical finite-reference qualification is not a rigorous continuum or infinite-domain bound. RH constrains far states/full fluxes,not shock interior. Primary R3 retains the original4seed labels and adds the next8,12independent runs plus3separate companions.20pytest/15runs/129gates PASS under unchanged numeric criteria; both earlier failed full attempts retained. Uniform-permutation/stable-cell matching has the same ideal pair law,not bit-identical RNG trajectories. Unbiased rounded macro arrivals reduce sampling variance; Poisson number statistics and thermodynamic fluctuations are outside scope. Primary t95 df11 and reference4seed df3 are descriptive intervals,not global adaptive95%coverage. Reference type: numerical-reference. Model identifier: hard-sphere-boltzmann. Reference formula: partial_t f+v_x partial_x f=Q_HS(f,f); sigma=pi*d^2=1/sqrt(2); lambda0=1; n,u,T,Pxx,Pxy,qx from pooled molecular moments. Published parameters: {"SPARTA_commit": "1ae18f3646e7c89f86e965f0f3c13fcc5f32e399", "T0": 1, "kB": 1, "m": 1, "n0": 1, "primary_independent_seeds": 12, "primary_t95_df": 11, "reference_configurations": ["base", "fine_grid", "half_dt"], "reference_seeds": [931001, 931002, 931003, 931004], "reference_t95_df": 3, "sigma": "1/sqrt(2)"}.

## Identity and scope

- Card ID: nma-reference-solution-dsmc-planar-shock
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/59
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

硬球DSMCのMach2平面衝撃波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
