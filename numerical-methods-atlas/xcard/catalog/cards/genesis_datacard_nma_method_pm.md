---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Deposit periodic 3D particle mass by CIC, FFT-solve Poisson after removing mean density, and interpolate acceleration back with matched CIC. The example uses the continuum Fourier symbol −4πG/k² and spectral derivatives. A static PM-only example without direct short-range correction. CIC smoothing, grid anisotropy, aliasing and finite resolution remain; the continuum Fourier Green function is not the inverse symbol of a finite-difference Laplacian. No P3M, TreePM split, Ewald, PME/SPME, expansion or time integration is included.",
      "ja": "周期3次元粒子の質量をCICで格子へ割り当て、平均密度を除いたPoisson方程式をFFTで解き、格子加速度を同じCICで粒子へ戻す。公開例は連続Fourier記号 −4πG/k² とスペクトル微分を使う。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "pm",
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
      "en": "FFT particle–mesh forces",
      "ja": "FFT粒子格子力"
    },
    "original_metadata_description": {
      "en": "Deposit periodic 3D particle mass by CIC, FFT-solve Poisson after removing mean density, and interpolate acceleration back with matched CIC. The example uses the continuum Fourier symbol −4πG/k² and spectral derivatives.",
      "ja": "周期3次元粒子の質量をCICで格子へ割り当て、平均密度を除いたPoisson方程式をFFTで解き、格子加速度を同じCICで粒子へ戻す。公開例は連続Fourier記号 −4πG/k² とスペクトル微分を使う。"
    },
    "records": [
      {
        "aliases": [
          "PM法",
          "particle mesh",
          "粒子格子法",
          "particle mesh method"
        ],
        "assumptions": [
          "A cubic periodic box, positive finite particle masses, finite positions, cubic n³ mesh with n≥4 and L>0; coordinates wrap modulo L in every axis.",
          "CIC deposits to eight vertices with product-linear weights divided by cell volume; interpolation uses the same weights. No CIC-window deconvolution is applied.",
          "∇²φ=4πG(ρ−meanρ), with φ̂(0)=0. Nonzero modes use −4πG/k² and acceleration is −∇φ. On even meshes, each derivative zeroes its own-axis Nyquist mode to retain a real odd operator."
        ],
        "assumptions_ja": [
          "立方体の周期箱、正かつ有限の粒子質量、有限位置、立方n³格子でn≥4、L>0を使う。位置は各軸でLを法として折り返す。",
          "CICは8隅への積線形重みで密度を作り、格子体積で割る。粒子へ戻す補間も同じ重み。CIC窓の逆補正は行わない。",
          "∇²φ=4πG(ρ−平均ρ)、φ̂(0)=0。非零モードは −4πG/k²、加速度は−∇φ。偶数格子の微分は各軸の対応Nyquistモードを零にして実の奇作用素を保つ。"
        ],
        "boundary_conditions": "Periodic in all directions with box length L. Mean removal enforces periodic-Poisson compatibility, while zeroing k=0 fixes the additive potential gauge. This is not the isolated-force problem.",
        "boundary_conditions_ja": "全方向周期、箱長L。平均密度を除くことで周期Poissonの整合性を満たし、k=0を零に固定してポテンシャルの加法定数を選ぶ。孤立境界の力とは同一問題でない。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "particle_gravity"
        ],
        "group": {
          "en": "Particle fields & gravity",
          "id": "long-range",
          "ja": "重力と長距離相互作用"
        },
        "id": "pm",
        "limitations": {
          "en": "A static PM-only example without direct short-range correction. CIC smoothing, grid anisotropy, aliasing and finite resolution remain; the continuum Fourier Green function is not the inverse symbol of a finite-difference Laplacian. No P3M, TreePM split, Ewald, PME/SPME, expansion or time integration is included.",
          "ja": "格子以下の近接力を直接補正しないPMのみの静的例。CIC平滑化、格子異方性・aliasing・有限解像度があり、連続Fourier Green関数を有限差分Laplacianの離散逆作用素と混同しない。P3M・TreePM分割・Ewald・PME/SPME・宇宙膨張・時間積分は含まない。"
        },
        "metadata_review": {
          "level": "method-specific sources and implementation inspected; no new numerical rerun",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Direct use for isolated boundaries or accurately resolved subgrid pair forces.",
              "Treating this example as an error-controlled Ewald/PME/SPME substitute."
            ],
            "ja": [
              "孤立境界や格子以下の近接力をこのまま必要とする場合。",
              "この例をEwald/PME/SPMEの誤差制御付き置換とみなす場合。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Checked CIC, Green function, gravitational sign and zero/Nyquist modes in code.",
                "ja": "CIC、Green関数、重力符号、零・Nyquistモードをコードで確認した。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Checked periodic wrapping, mean removal and potential gauge.",
                "ja": "周期折返し・平均除去・ポテンシャルのゲージを確認した。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Specified PM-only static scope and finite grid resolution.",
                "ja": "PMのみ・静的・格子有限解像度の範囲を明記した。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Distinguished top-level G=1 from lower-level gravity selection.",
                "ja": "上位G=1と下位gravity指定を区別した。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Periodic particle gravity through the mesh Poisson problem for density contrast.",
            "ja": "平均密度を差し引いた、周期粒子系の格子上重力Poisson問題と粒子加速度。"
          },
          "use_when": {
            "en": [
              "Studying particle/mesh coupling, mass conservation and the zero mode in a periodic system.",
              "Checking gravitational sign and gauge with a single Fourier mode."
            ],
            "ja": [
              "周期系で粒子と格子の結合、質量保存、零モードを調べるとき。",
              "単一Fourierモードにより重力の符号・ゲージを確かめるとき。"
            ]
          },
          "variant": {
            "en": "Eight-vertex CIC deposition/interpolation, FFT Poisson with continuum k², fixed zero mode and spectral acceleration.",
            "ja": "8点CIC割当て/補間、連続k²記号のFFT Poisson、k=0固定、スペクトル加速度。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "cic_deposit, cic_interpolate, periodic_poisson, pm_acceleration",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/particle_gravity.py"
              },
              {
                "kind": "test",
                "label": "periodic CIC mass/wrap, sinusoid/gauge/mean and matched-CIC self/total-force tests",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_particle_gravity.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "New quantitative 3D PM-window, aliasing or grid-anisotropy analysis.",
                "An independent fixed run matching boundaries to direct/Ewald references, and time integration."
              ],
              "ja": [
                "3次元のPM窓・aliasing・格子異方性の新しい定量誤差解析。",
                "直接和やEwaldと異なる境界を揃えた独立の固定実行例、時間積分。"
              ]
            },
            "summary": {
              "en": "Inspected cic_deposit/interpolate, periodic_poisson, pm_acceleration and existing mass/wrapping, sinusoidal potential/attraction sign, mean/gauge, CIC self-force and total-internal-force tests; no rerun.",
              "ja": "cic_deposit/interpolate、periodic_poisson、pm_accelerationと、質量/周期折返し、正弦密度のφと引力符号、平均除去・ゲージ、CIC自己力・全内力の既存検査を読んだ。今回は再実行していない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "FFT particle–mesh forces",
          "ja": "FFT粒子格子力"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/particle-field-steps/#pm",
          "ja": "/numerical-methods-atlas/ja/read/particle-field-steps/#pm"
        },
        "references": [
          {
            "bibliography_id": "eastwood1974-a0a7f3",
            "kind": "primary-research",
            "label": "Eastwood, J. W. & Hockney, R. W. (1974). Shaping the force law in two-dimensional particle-mesh models.",
            "role": "formulation",
            "scope": "Primary PM charge-sharing/CIC and Fourier-force-shaping research in 2D; context for assignment and mesh-force errors, not a derivation of this 3D gravity implementation.",
            "supports": {
              "en": "Directly supports PM assignment/CIC and mesh-force error context; this 2D paper is not a validation of the implemented 3D Green function.",
              "ja": "PMのCICを含む割当てと格子の力の誤差に直接関係する一次研究。2次元の論文であり、本実装の3次元Green関数を検証する文献とはしない。"
            },
            "url": "https://doi.org/10.1016/0021-9991(74)90044-8",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and metadata returned by web search; full text not reviewed.",
              "url": "https://www.sciencedirect.com/science/article/pii/0021999174900448"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Deposit periodic 3D particle mass by CIC, FFT-solve Poisson after removing mean density, and interpolate acceleration back with matched CIC. The example uses the continuum Fourier symbol −4πG/k² and spectral derivatives.",
          "ja": "周期3次元粒子の質量をCICで格子へ割り当て、平均密度を除いたPoisson方程式をFFTで解き、格子加速度を同じCICで粒子へ戻す。公開例は連続Fourier記号 −4πG/k² とスペクトル微分を使う。"
        },
        "test_files": [
          "test_particle_gravity"
        ],
        "units": "pm_acceleration is a dimensionless G=1 example. L and positions share a length unit; density, potential and acceleration scale as M/L³, GM/L and GM/L². Only the lower-level periodic_poisson accepts a positive gravity parameter.",
        "units_ja": "pm_accelerationはG=1固定の無次元例。L・位置には同じ長さ単位を使い、ρは質量/L³、φはGM/L、加速度はGM/L²に対応する。下位関数periodic_poissonのみ正のgravityを指定できる。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/74",
        "record_sha256": "6b39adc70b5b4d9f00602afa27dd30cfc827911565647ab084723ad886997284",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/particle-field-steps/#pm",
      "ja": "/numerical-methods-atlas/ja/read/particle-field-steps/#pm"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Deposit periodic 3D particle mass by CIC, FFT-solve Poisson after removing mean density, and interpolate acceleration back with matched CIC. The example uses the continuum Fourier symbol −4πG/k² and spectral derivatives. A static PM-only example without direct short-range correction. CIC smoothing, grid anisotropy, aliasing and finite resolution remain; the continuum Fourier Green function is not the inverse symbol of a finite-difference Laplacian. No P3M, TreePM split, Ewald, PME/SPME, expansion or time integration is included.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "FFT particle–mesh forces",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pm"
    },
    "coverage": "Resource metadata for method pm. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_pm.md",
        "id": {
          "type": "local",
          "value": "nma-method-pm-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Deposit periodic 3D particle mass by CIC, FFT-solve Poisson after removing mean density, and interpolate acceleration back with matched CIC. The example uses the continuum Fourier symbol −4πG/k² and spectral derivatives. A static PM-only example without direct short-range correction. CIC smoothing, grid anisotropy, aliasing and finite resolution remain; the continuum Fourier Green function is not the inverse symbol of a finite-difference Laplacian. No P3M, TreePM split, Ewald, PME/SPME, expansion or time integration is included.",
        "keywords": [
          "method",
          "pm",
          "FFT粒子格子力",
          "FFT particle–mesh forces",
          "PM法",
          "particle mesh",
          "粒子格子法",
          "particle mesh method",
          "nma-method-pm"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "FFT particle–mesh forces",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-pm",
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
    "method",
    "pm",
    "FFT粒子格子力",
    "FFT particle–mesh forces",
    "PM法",
    "particle mesh",
    "粒子格子法",
    "particle mesh method",
    "nma-method-pm"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "FFT particle–mesh forces",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pm",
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

# FFT particle–mesh forces

Metadata record describing an atlas method resource. Deposit periodic 3D particle mass by CIC, FFT-solve Poisson after removing mean density, and interpolate acceleration back with matched CIC. The example uses the continuum Fourier symbol −4πG/k² and spectral derivatives. A static PM-only example without direct short-range correction. CIC smoothing, grid anisotropy, aliasing and finite resolution remain; the continuum Fourier Green function is not the inverse symbol of a finite-difference Laplacian. No P3M, TreePM split, Ewald, PME/SPME, expansion or time integration is included.

## Identity and scope

- Card ID: nma-method-pm
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/74
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

FFT粒子格子力

周期3次元粒子の質量をCICで格子へ割り当て、平均密度を除いたPoisson方程式をFFTで解き、格子加速度を同じCICで粒子へ戻す。公開例は連続Fourier記号 −4πG/k² とスペクトル微分を使う。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
