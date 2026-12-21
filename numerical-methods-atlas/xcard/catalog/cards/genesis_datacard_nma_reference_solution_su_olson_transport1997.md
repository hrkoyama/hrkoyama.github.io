---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Su–Olson transport: primary2023author-provided analytical benchmark data\". Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs. Actual comparison uses independently published analytical benchmark tables from the pinned2023primary-author repository,not trained outputs and not the primary transport method. Five-decimal rounding,raw shape/hash,finite coordinates,causal/homogeneous limits and exact source/normalization matching were qualified in the54check reference study. Original1997full text/tables were not directly verified; transcription versus regeneration is unknown. No source-off/general-scattering/global-angular-order certification. A separately recorded matched periodic companion qualifies an independently assembled continuum-space angular matrix before any primary mode probes:141 fixed checks include GL64/128 finite moment sensitivity, capacity-weighted generator identities, exact homogeneous k=0 exchange for epsilon.25/1/2, and two full GL128 final-vector comparisons with a separately written DOP853 derivative. The primary uses the actual FV stencil recovered by real cosine/sine probes and reconstructs all cell means. Both new matrix-action paths share scipy.sparse.linalg.expm_multiply(csr_matrix(t*A),initial,traceA=t*trace(A)); this shared primitive is not an independent primary time engine, and DOP853 qualifies only the reference propagation. The analytic diffusion limit includes material capacity epsilon+1. Initial F0 versus nonzero Fick flux is retained; asymptotic gates use only final scaled time s=.25. N grows as kappa squared and resolves the mean free path, so neither fixed-grid AP behavior nor the primary SSPRK2 temporal accuracy is certified. This companion does not supply the unread original1997 tables or replace the1996 Marshak-boundary reference. Reference type: numerical-reference. Model identifier: static-grey-transfer. Reference formula: epsilon*I_tau+mu*I_x+I=V+Q; V_tau=E-V; E=.5*integral_-1^1 I dmu; I=2U of Crilly2023Appendix4.1; conserved total epsilon*E+V. Separate periodic companion: epsilon*I_t+mu*I_x=kappa*(V-I), V_t=kappa*(E-V); F approximately -E_x/(3*kappa), (epsilon+1)*E_t approximately E_xx/(3*kappa). For h=2*pi/N, A_N=.1*sin(h/2)/(h/2), E_diff=V_diff=1+A_N*exp[-s/(3*(epsilon+1))]*cos(x), t=kappa*s. Published parameters: {\"compared_x_limit\": 6.0, \"compared_x_points\": 13, \"data_commit\": \"3e4f636299d62bc03f7118cfc884230c756f9d87\", \"elastic_scattering\": 0.0, \"epsilon\": 1.0, \"matched_periodic_companion\": {\"boundary\": \"periodic\", \"c\": 1.0, \"cells\": [128, 512, 2048], \"different_from_source_driven_1997_benchmark\": true, \"edition\": \"2026-11-24-r2\", \"effective_diffusivity\": \"1/[3*kappa*(epsilon+1)]\", \"epsilon\": 1.0, \"final_time_only_asymptotic_gates\": true, \"initial\": \"actual cell means of I=V=1+.1*cos(x), initial F=0\", \"kappa\": [4, 8, 16], \"ordinates\": 32, \"physical_domain\": [0.0, \"2*pi\"], \"physical_times\": \"t=kappa*s\", \"radiation_diffusivity\": \"1/(3*kappa)\", \"reference_angular_rules\": [64, 128], \"reference_qualification_checks\": 141, \"scaled_times\": [0.0, 0.0625, 0.125, 0.25], \"source\": 0.0}, \"raw_table_shape\": [15, 7], \"reference_times\": [0.1, 1.0, 3.16228], \"source_amplitude\": 1.0, \"source_half_width\": 0.5, \"source_off\": 10.0}."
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
    "legacy_id": "su-olson-transport1997",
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
      "en": "Su–Olson transport: primary2023author-provided analytical benchmark data",
      "ja": "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution su-olson-transport1997. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs.",
          "ja": "無限領域の対称1次元角度輸送と物質交換で、ε=1、弾性散乱なし、低温の零初期状態です。Q=1を|x|<0.5、0<τ<10に与えます。主計算は左反射・十分遠い右入射真空の半領域で、比較時刻は境界の影響前です。別の同条件比較用の周期セル平均制御は、物理座標x∈[0,2π)、c=ε=1、κ=4/8/16、N=128/512/2048、Q=0、初期I=V=1+0.1cos(x)、s=0/.0625/.125/.25に対するt=κsを用います。この制御は1997のsource駆動問題とは初期・境界・sourceが異なり、制御内のFV・連続角度参照・拡散比較に同じ入力を用います。"
        },
        "bounds": [
          [
            0.0,
            8.0
          ]
        ],
        "citations": [
          {
            "note": "Publisher abstract/metadata read only. Original full text,integral normalization and original numerical tables were not directly read or transcribed. The actual comparison is independently attributed to the selected2023author repository below.",
            "role": "original-problem",
            "title": "B. Su and G. L. Olson (1997), An analytical benchmark for non-equilibrium radiative transfer in an isotropically scattering medium, Annals of Nuclear Energy24(13),1035–1055",
            "url": "https://doi.org/10.1016/S0306-4549(96)00100-4"
          },
          {
            "note": "Actually read and visually verified PDFpage6 Appendix4.1 equations7–10: epsilon*d_tau U+mu*d_x U+U=V/2+Q/2,V_tau=W−V. With I=2U, E=W. epsilon1,x0=.5,source duration10; no direct original1997-table verification.",
            "role": "primary-author-model-normalization",
            "title": "A. Crilly (2023), Learning closure relations using differentiable programming: an example in radiation transport",
            "url": "https://raw.githubusercontent.com/ml4physicalsciences/ml4physicalsciences.github.io/master/2023/files/NeurIPS_ML4PS_2023_16.pdf"
          },
          {
            "note": "Pinned W/Vtransport data,coordinates,times and README actually read. Repository calls them analytical Su–Olson data; transcription versus regeneration is undocumented. They are not trained-closure/model predictions. Retain full15×7raw table; compare13points at tau.1,1,3.16228 with matching source/epsilon/units. Rounded five-decimal finite data,not a rigorous exact reference.",
            "role": "qualified-independent-published-data",
            "title": "A. Crilly RTClosureJAX pinned SuOlsonData analytical benchmark tables",
            "url": "https://github.com/aidancrilly/RTClosureJAX/tree/3e4f636299d62bc03f7118cfc884230c756f9d87/SuOlsonData"
          },
          {
            "note": "Actual MIT license read and retained with the bundled raw table. No redistribution of the2023paper PDF is required by this packet.",
            "role": "reference-data-license",
            "title": "RTClosureJAX pinned MIT license",
            "url": "https://github.com/aidancrilly/RTClosureJAX/blob/3e4f636299d62bc03f7118cfc884230c756f9d87/LICENSE"
          },
          {
            "note": "Actually inspected installed1.14.1 source/API docstring and the versioned official API action/traceA section. Shared by the new FV-mode and continuum-reference propagators; mathematical action equivalence is not bit equivalence or independent-engine evidence. The linked algorithm papers were not read as part of this update.",
            "role": "shared-exponential-action-API",
            "title": "SciPy1.14.1 expm_multiply: matrix exponential action and trace preconditioning",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.expm_multiply.html"
          },
          {
            "note": "Read selected official API sections for complex initial states,DOP853 and fixed tolerances. Two separately written continuum derivatives are compared to the shared exponential action under frozen141checks. This is finite reference qualification,not a primary SSPRK2 order test or a rigorous bound; original DOP853 papers were not reviewed here.",
            "role": "independent-reference-propagator-qualification",
            "title": "SciPy1.14.1 solve_ivp: DOP853 and complex initial states",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html"
          }
        ],
        "components": [
          "radiation E=W",
          "material V"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "epsilon*I_tau+mu*I_x+I=V+Q; V_tau=E-V; E=.5*integral_-1^1 I dmu; I=2U of Crilly2023Appendix4.1; conserved total epsilon*E+V. Separate periodic companion: epsilon*I_t+mu*I_x=kappa*(V-I), V_t=kappa*(E-V); F approximately -E_x/(3*kappa), (epsilon+1)*E_t approximately E_xx/(3*kappa). For h=2*pi/N, A_N=.1*sin(h/2)/(h/2), E_diff=V_diff=1+A_N*exp[-s/(3*(epsilon+1))]*cos(x), t=kappa*s.",
        "id": "su-olson-transport1997",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "static-grey-transfer",
        "parameters": {
          "compared_x_limit": 6.0,
          "compared_x_points": 13,
          "data_commit": "3e4f636299d62bc03f7118cfc884230c756f9d87",
          "elastic_scattering": 0.0,
          "epsilon": 1.0,
          "matched_periodic_companion": {
            "boundary": "periodic",
            "c": 1.0,
            "cells": [
              128,
              512,
              2048
            ],
            "different_from_source_driven_1997_benchmark": true,
            "edition": "2026-11-24-r2",
            "effective_diffusivity": "1/[3*kappa*(epsilon+1)]",
            "epsilon": 1.0,
            "final_time_only_asymptotic_gates": true,
            "initial": "actual cell means of I=V=1+.1*cos(x), initial F=0",
            "kappa": [
              4,
              8,
              16
            ],
            "ordinates": 32,
            "physical_domain": [
              0.0,
              "2*pi"
            ],
            "physical_times": "t=kappa*s",
            "radiation_diffusivity": "1/(3*kappa)",
            "reference_angular_rules": [
              64,
              128
            ],
            "reference_qualification_checks": 141,
            "scaled_times": [
              0.0,
              0.0625,
              0.125,
              0.25
            ],
            "source": 0.0
          },
          "raw_table_shape": [
            15,
            7
          ],
          "reference_times": [
            0.1,
            1.0,
            3.16228
          ],
          "source_amplitude": 1.0,
          "source_half_width": 0.5,
          "source_off": 10.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-radiation-matter/#su-olson-transport1997",
          "ja": "/numerical-methods-atlas/ja/read/validation-radiation-matter/#su-olson-transport1997"
        },
        "reference_scope": "Actual comparison uses independently published analytical benchmark tables from the pinned2023primary-author repository,not trained outputs and not the primary transport method. Five-decimal rounding,raw shape/hash,finite coordinates,causal/homogeneous limits and exact source/normalization matching were qualified in the54check reference study. Original1997full text/tables were not directly verified; transcription versus regeneration is unknown. No source-off/general-scattering/global-angular-order certification. A separately recorded matched periodic companion qualifies an independently assembled continuum-space angular matrix before any primary mode probes:141 fixed checks include GL64/128 finite moment sensitivity, capacity-weighted generator identities, exact homogeneous k=0 exchange for epsilon.25/1/2, and two full GL128 final-vector comparisons with a separately written DOP853 derivative. The primary uses the actual FV stencil recovered by real cosine/sine probes and reconstructs all cell means. Both new matrix-action paths share scipy.sparse.linalg.expm_multiply(csr_matrix(t*A),initial,traceA=t*trace(A)); this shared primitive is not an independent primary time engine, and DOP853 qualifies only the reference propagation. The analytic diffusion limit includes material capacity epsilon+1. Initial F0 versus nonzero Fick flux is retained; asymptotic gates use only final scaled time s=.25. N grows as kappa squared and resolves the mean free path, so neither fixed-grid AP behavior nor the primary SSPRK2 temporal accuracy is certified. This companion does not supply the unread original1997 tables or replace the1996 Marshak-boundary reference.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja"
                },
                "id": "su-olson-transport1997",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "scope": {
                  "en": "Evolve actual signed-angle transport/material exchange and compare with pinned analytical benchmark tables provided by the2023primary author.",
                  "ja": "物質交換を含む実際の正負角度輸送を進め、2023原著者公開の解析benchmark表と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=ja"
            },
            "id": "su-olson-transport1997",
            "image": {
              "caption": {
                "en": "Scientific preview from the actual saved numerical fields.",
                "ja": "保存した実計算場の科学プレビュー。"
              },
              "height": 568,
              "sha256": "00ed0c00d9a00b8c994b9aede72db9659dd505b5fecc12fa3b819471e7015dc8",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997-preview.png",
              "width": 1098
            },
            "name": {
              "en": "Su–Olson transport with an independently published analytical table",
              "ja": "Su–Olson1997角度輸送の独立公開表比較"
            },
            "note": {
              "en": "No direct original1997fulltext/tablecomparison claim. TheauthorREADMEdoesnotstate transcriptionversusregeneration. Source-offprofiles,generalscattering,globalcontinuumerrorandangularorderarenotcertified. The addition is a resolved N~kappa^2 semidiscrete periodic control,not fixed-grid AP or an SSPRK2 diffusion-time order certificate. Initial F0 versus nonzero Fick flux is retained;limit gates use final s=.25 only. SciPy sparse expm_multiply is shared;DOP853 qualifies the reference propagator.",
              "ja": "原1997本文・原表と直接照合したとはしません。公開表の転記か再生成かは著者READMEに未記載。source停止後、一般散乱、全時空間の連続体誤差や角度次数は未認証です。 この追加はκhを解像したN∝κ²の半離散周期制御で、固定格子AP性や主SSPRK2の拡散時間次数を認証しません。初期F0と非零Fick流束の初期層を保持し、極限判定は最終s=.25のみ。両行列伝播にSciPy sparse expm_multiplyを共有し、DOP853照合は参照伝播器の資格です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1016/S0306-4549(96)00100-4",
          "https://raw.githubusercontent.com/ml4physicalsciences/ml4physicalsciences.github.io/master/2023/files/NeurIPS_ML4PS_2023_16.pdf",
          "https://github.com/aidancrilly/RTClosureJAX/tree/3e4f636299d62bc03f7118cfc884230c756f9d87/SuOlsonData",
          "https://github.com/aidancrilly/RTClosureJAX/blob/3e4f636299d62bc03f7118cfc884230c756f9d87/LICENSE",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.expm_multiply.html",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html"
        ],
        "title": {
          "en": "Su–Olson transport: primary2023author-provided analytical benchmark data",
          "ja": "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en#su-olson-transport1997-en-measurements",
          "ja": "/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja#su-olson-transport1997-ja-measurements"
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
        "pointer": "/cases/66",
        "record_sha256": "558f183453eb92ccdbb2b6341e7cbf8e480f301cff767c1e89dab0aec063e1fc",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-radiation-matter/#su-olson-transport1997",
      "ja": "/numerical-methods-atlas/ja/read/validation-radiation-matter/#su-olson-transport1997"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Su–Olson transport: primary2023author-provided analytical benchmark data\". Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs. Actual comparison uses independently published analytical benchmark tables from the pinned2023primary-author repository,not trained outputs and not the primary transport method. Five-decimal rounding,raw shape/hash,finite coordinates,causal/homogeneous limits and exact source/normalization matching were qualified in the54check reference study. Original1997full text/tables were not directly verified; transcription versus regeneration is unknown. No source-off/general-scattering/global-angular-order certification. A separately recorded matched periodic companion qualifies an independently assembled continuum-space angular matrix before any primary mode probes:141 fixed checks include GL64/128 finite moment sensitivity, capacity-weighted generator identities, exact homogeneous k=0 exchange for epsilon.25/1/2, and two full GL128 final-vector comparisons with a separately written DOP853 derivative. The primary uses the actual FV stencil recovered by real cosine/sine probes and reconstructs all cell means. Both new matrix-action paths share scipy.sparse.linalg.expm_multiply(csr_matrix(t*A),initial,traceA=t*trace(A)); this shared primitive is not an independent primary time engine, and DOP853 qualifies only the reference propagation. The analytic diffusion limit includes material capacity epsilon+1. Initial F0 versus nonzero Fick flux is retained; asymptotic gates use only final scaled time s=.25. N grows as kappa squared and resolves the mean free path, so neither fixed-grid AP behavior nor the primary SSPRK2 temporal accuracy is certified. This companion does not supply the unread original1997 tables or replace the1996 Marshak-boundary reference. Reference type: numerical-reference. Model identifier: static-grey-transfer. Reference formula: epsilon*I_tau+mu*I_x+I=V+Q; V_tau=E-V; E=.5*integral_-1^1 I dmu; I=2U of Crilly2023Appendix4.1; conserved total epsilon*E+V. Separate periodic companion: epsilon*I_t+mu*I_x=kappa*(V-I), V_t=kappa*(E-V); F approximately -E_x/(3*kappa), (epsilon+1)*E_t approximately E_xx/(3*kappa). For h=2*pi/N, A_N=.1*sin(h/2)/(h/2), E_diff=V_diff=1+A_N*exp[-s/(3*(epsilon+1))]*cos(x), t=kappa*s. Published parameters: {\"compared_x_limit\": 6.0, \"compared_x_points\": 13, \"data_commit\": \"3e4f636299d62bc03f7118cfc884230c756f9d87\", \"elastic_scattering\": 0.0, \"epsilon\": 1.0, \"matched_periodic_companion\": {\"boundary\": \"periodic\", \"c\": 1.0, \"cells\": [128, 512, 2048], \"different_from_source_driven_1997_benchmark\": true, \"edition\": \"2026-11-24-r2\", \"effective_diffusivity\": \"1/[3*kappa*(epsilon+1)]\", \"epsilon\": 1.0, \"final_time_only_asymptotic_gates\": true, \"initial\": \"actual cell means of I=V=1+.1*cos(x), initial F=0\", \"kappa\": [4, 8, 16], \"ordinates\": 32, \"physical_domain\": [0.0, \"2*pi\"], \"physical_times\": \"t=kappa*s\", \"radiation_diffusivity\": \"1/(3*kappa)\", \"reference_angular_rules\": [64, 128], \"reference_qualification_checks\": 141, \"scaled_times\": [0.0, 0.0625, 0.125, 0.25], \"source\": 0.0}, \"raw_table_shape\": [15, 7], \"reference_times\": [0.1, 1.0, 3.16228], \"source_amplitude\": 1.0, \"source_half_width\": 0.5, \"source_off\": 10.0}.",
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
      "title": "Su–Olson transport: primary2023author-provided analytical benchmark data",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-su-olson-transport1997"
    },
    "coverage": "Resource metadata for reference-solution su-olson-transport1997. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_su_olson_transport1997.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-su-olson-transport1997-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Su–Olson transport: primary2023author-provided analytical benchmark data\". Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs. Actual comparison uses independently published analytical benchmark tables from the pinned2023primary-author repository,not trained outputs and not the primary transport method. Five-decimal rounding,raw shape/hash,finite coordinates,causal/homogeneous limits and exact source/normalization matching were qualified in the54check reference study. Original1997full text/tables were not directly verified; transcription versus regeneration is unknown. No source-off/general-scattering/global-angular-order certification. A separately recorded matched periodic companion qualifies an independently assembled continuum-space angular matrix before any primary mode probes:141 fixed checks include GL64/128 finite moment sensitivity, capacity-weighted generator identities, exact homogeneous k=0 exchange for epsilon.25/1/2, and two full GL128 final-vector comparisons with a separately written DOP853 derivative. The primary uses the actual FV stencil recovered by real cosine/sine probes and reconstructs all cell means. Both new matrix-action paths share scipy.sparse.linalg.expm_multiply(csr_matrix(t*A),initial,traceA=t*trace(A)); this shared primitive is not an independent primary time engine, and DOP853 qualifies only the reference propagation. The analytic diffusion limit includes material capacity epsilon+1. Initial F0 versus nonzero Fick flux is retained; asymptotic gates use only final scaled time s=.25. N grows as kappa squared and resolves the mean free path, so neither fixed-grid AP behavior nor the primary SSPRK2 temporal accuracy is certified. This companion does not supply the unread original1997 tables or replace the1996 Marshak-boundary reference. Reference type: numerical-reference. Model identifier: static-grey-transfer. Reference formula: epsilon*I_tau+mu*I_x+I=V+Q; V_tau=E-V; E=.5*integral_-1^1 I dmu; I=2U of Crilly2023Appendix4.1; conserved total epsilon*E+V. Separate periodic companion: epsilon*I_t+mu*I_x=kappa*(V-I), V_t=kappa*(E-V); F approximately -E_x/(3*kappa), (epsilon+1)*E_t approximately E_xx/(3*kappa). For h=2*pi/N, A_N=.1*sin(h/2)/(h/2), E_diff=V_diff=1+A_N*exp[-s/(3*(epsilon+1))]*cos(x), t=kappa*s. Published parameters: {\"compared_x_limit\": 6.0, \"compared_x_points\": 13, \"data_commit\": \"3e4f636299d62bc03f7118cfc884230c756f9d87\", \"elastic_scattering\": 0.0, \"epsilon\": 1.0, \"matched_periodic_companion\": {\"boundary\": \"periodic\", \"c\": 1.0, \"cells\": [128, 512, 2048], \"different_from_source_driven_1997_benchmark\": true, \"edition\": \"2026-11-24-r2\", \"effective_diffusivity\": \"1/[3*kappa*(epsilon+1)]\", \"epsilon\": 1.0, \"final_time_only_asymptotic_gates\": true, \"initial\": \"actual cell means of I=V=1+.1*cos(x), initial F=0\", \"kappa\": [4, 8, 16], \"ordinates\": 32, \"physical_domain\": [0.0, \"2*pi\"], \"physical_times\": \"t=kappa*s\", \"radiation_diffusivity\": \"1/(3*kappa)\", \"reference_angular_rules\": [64, 128], \"reference_qualification_checks\": 141, \"scaled_times\": [0.0, 0.0625, 0.125, 0.25], \"source\": 0.0}, \"raw_table_shape\": [15, 7], \"reference_times\": [0.1, 1.0, 3.16228], \"source_amplitude\": 1.0, \"source_half_width\": 0.5, \"source_off\": 10.0}.",
        "keywords": [
          "reference-solution",
          "su-olson-transport1997",
          "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表",
          "Su–Olson transport: primary2023author-provided analytical benchmark data",
          "nma-reference-solution-su-olson-transport1997"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Su–Olson transport: primary2023author-provided analytical benchmark data",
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
  "id": "nma-reference-solution-su-olson-transport1997",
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
    "su-olson-transport1997",
    "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表",
    "Su–Olson transport: primary2023author-provided analytical benchmark data",
    "nma-reference-solution-su-olson-transport1997"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Su–Olson transport: primary2023author-provided analytical benchmark data",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-su-olson-transport1997",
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

# Su–Olson transport: primary2023author-provided analytical benchmark data

NaN metadata entry for the reference solution "Su–Olson transport: primary2023author-provided analytical benchmark data". Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs. Actual comparison uses independently published analytical benchmark tables from the pinned2023primary-author repository,not trained outputs and not the primary transport method. Five-decimal rounding,raw shape/hash,finite coordinates,causal/homogeneous limits and exact source/normalization matching were qualified in the54check reference study. Original1997full text/tables were not directly verified; transcription versus regeneration is unknown. No source-off/general-scattering/global-angular-order certification. A separately recorded matched periodic companion qualifies an independently assembled continuum-space angular matrix before any primary mode probes:141 fixed checks include GL64/128 finite moment sensitivity, capacity-weighted generator identities, exact homogeneous k=0 exchange for epsilon.25/1/2, and two full GL128 final-vector comparisons with a separately written DOP853 derivative. The primary uses the actual FV stencil recovered by real cosine/sine probes and reconstructs all cell means. Both new matrix-action paths share scipy.sparse.linalg.expm_multiply(csr_matrix(t*A),initial,traceA=t*trace(A)); this shared primitive is not an independent primary time engine, and DOP853 qualifies only the reference propagation. The analytic diffusion limit includes material capacity epsilon+1. Initial F0 versus nonzero Fick flux is retained; asymptotic gates use only final scaled time s=.25. N grows as kappa squared and resolves the mean free path, so neither fixed-grid AP behavior nor the primary SSPRK2 temporal accuracy is certified. This companion does not supply the unread original1997 tables or replace the1996 Marshak-boundary reference. Reference type: numerical-reference. Model identifier: static-grey-transfer. Reference formula: epsilon*I_tau+mu*I_x+I=V+Q; V_tau=E-V; E=.5*integral_-1^1 I dmu; I=2U of Crilly2023Appendix4.1; conserved total epsilon*E+V. Separate periodic companion: epsilon*I_t+mu*I_x=kappa*(V-I), V_t=kappa*(E-V); F approximately -E_x/(3*kappa), (epsilon+1)*E_t approximately E_xx/(3*kappa). For h=2*pi/N, A_N=.1*sin(h/2)/(h/2), E_diff=V_diff=1+A_N*exp[-s/(3*(epsilon+1))]*cos(x), t=kappa*s. Published parameters: {"compared_x_limit": 6.0, "compared_x_points": 13, "data_commit": "3e4f636299d62bc03f7118cfc884230c756f9d87", "elastic_scattering": 0.0, "epsilon": 1.0, "matched_periodic_companion": {"boundary": "periodic", "c": 1.0, "cells": [128, 512, 2048], "different_from_source_driven_1997_benchmark": true, "edition": "2026-11-24-r2", "effective_diffusivity": "1/[3*kappa*(epsilon+1)]", "epsilon": 1.0, "final_time_only_asymptotic_gates": true, "initial": "actual cell means of I=V=1+.1*cos(x), initial F=0", "kappa": [4, 8, 16], "ordinates": 32, "physical_domain": [0.0, "2*pi"], "physical_times": "t=kappa*s", "radiation_diffusivity": "1/(3*kappa)", "reference_angular_rules": [64, 128], "reference_qualification_checks": 141, "scaled_times": [0.0, 0.0625, 0.125, 0.25], "source": 0.0}, "raw_table_shape": [15, 7], "reference_times": [0.1, 1.0, 3.16228], "source_amplitude": 1.0, "source_half_width": 0.5, "source_off": 10.0}.

## Identity and scope

- Card ID: nma-reference-solution-su-olson-transport1997
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/66
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Su–Olson輸送：2023著者公開の独立解析ベンチマーク表



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
