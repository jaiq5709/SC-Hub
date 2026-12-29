/* ==========================================================================
   BYD 상담 허브 로컬(file://) 폴백 데이터 스냅샷
   - 로컬 폴더에서 HTML을 더블클릭(file://)해 열 때 브라우저 CORS 정책으로
     fetch('./data/*.json')가 차단되는 경우에만 사용합니다.
   - 웹 서버(http/https) 및 Capacitor 앱에서는 항상 data/*.json을 최우선 로드합니다.
   ========================================================================== */
window.BYD_FALLBACK_DATA = {
  version: {
    "version":  "2026.11.03",
    "displayDate":  "2026.11.03 기준",
    "updatedAt":  "2026-12-28T16:35:00+09:00",
    "notice":  {
                   "enabled":  true,
                   "type":  "info",
                   "text":  "현재 표시된 차량 가격·보조금·금융 조건은 2026.11.03 기준 데이터입니다. 실제 계약 시점의 조건을 반드시 확인해 주세요."
               }
},
  vehicles: {
    "defaults":  {
                     "evTaxRate":  0.07,
                     "evTaxReductionLimit":  1400000,
                     "etcRegCost":  66900,
                     "deliveryCost":  72600,
                     "defaultDeposit":  500000,
                     "evTax":  {
                                   "taxRate":  0.07,
                                   "vatDivisor":  1.1,
                                   "basis":  "netCarPrice",
                                   "reductionLimit":  1400000,
                                   "roundUnit":  10
                               },
                     "sideCosts":  {
                                       "regAndStampLabel":  "등록대행료 · 인지대(번호판대 등)",
                                       "regAndStampCost":  66900,
                                       "deliveryLabel":  "탁송료",
                                       "deliveryCost":  72600,
                                       "defaultBondRate":  0,
                                       "defaultDeposit":  500000
                                   }
                 },
    "lineup":  [
                   {
                       "model":  "SEALION7",
                       "category":  "ev-suv",
                       "tag":  "전기 SUV",
                       "enName":  "BYD SEALION 7",
                       "koName":  "씨라이언 7",
                       "desc":  "스포티한 디자인과 실용적인 공간을 함께 살펴보세요.",
                       "rangeLabel":  "복합 주행거리",
                       "rangeValue":  "398 km",
                       "priceLabel":  null,
                       "detailUrl":  "models/sealion7.html",
                       "detailLabel":  "컬러 · 제원 보기",
                       "quoteUrl":  "quote.html?model=SEALION7",
                       "image":  "assets/sealion7.webp",
                       "alt":  "BYD 씨라이언 7"
                   },
                   {
                       "model":  "SEALION6",
                       "category":  "phev",
                       "tag":  "플러그인 하이브리드 SUV",
                       "enName":  "BYD SEALION 6 DM-i",
                       "koName":  "씨라이언 6 DM-i",
                       "desc":  "EV 주행과 하이브리드 주행을 함께 고려하는 SUV입니다.",
                       "rangeLabel":  "EV 복합 주행",
                       "rangeValue":  "70 km",
                       "priceLabel":  null,
                       "detailUrl":  "models/sealion6.html",
                       "detailLabel":  "컬러 · 제원 보기",
                       "quoteUrl":  "quote.html?model=SEALION6",
                       "image":  "assets/sealion6.webp",
                       "alt":  "BYD 씨라이언 6 DM-i"
                   },
                   {
                       "model":  "DOLPHIN",
                       "category":  "sedan-hatch",
                       "tag":  "전기 해치백",
                       "enName":  "BYD DOLPHIN",
                       "koName":  "돌핀",
                       "desc":  "작은 차체 안에 실용성을 담은 전기 해치백입니다.",
                       "rangeLabel":  "복합 주행거리",
                       "rangeValue":  "307 km",
                       "priceLabel":  null,
                       "detailUrl":  "models/dolphin.html",
                       "detailLabel":  "컬러 · 제원 보기",
                       "quoteUrl":  "quote.html?model=DOLPHIN",
                       "image":  "assets/dolphin.webp",
                       "alt":  "BYD 돌핀"
                   },
                   {
                       "model":  "ATTO3",
                       "category":  "ev-suv",
                       "tag":  "전기 SUV",
                       "enName":  "BYD ATTO 3",
                       "koName":  "아토 3",
                       "desc":  "도심과 주말의 이동을 함께 생각하는 전기 SUV입니다.",
                       "rangeLabel":  "복합 주행거리",
                       "rangeValue":  "321 km",
                       "priceLabel":  null,
                       "detailUrl":  "models/atto3.html",
                       "detailLabel":  "컬러 · 제원 보기",
                       "quoteUrl":  "quote.html?model=ATTO3",
                       "image":  "assets/atto3.webp",
                       "alt":  "BYD 아토 3"
                   },
                   {
                       "model":  "SEAL",
                       "category":  "sedan-hatch",
                       "tag":  "전기 세단",
                       "enName":  "BYD SEAL",
                       "koName":  "씰",
                       "desc":  "후륜구동과 사륜구동을 비교할 수 있는 전기 세단입니다.",
                       "rangeLabel":  "복합 주행거리",
                       "rangeValue":  "449 km",
                       "priceLabel":  null,
                       "detailUrl":  "models/seal.html",
                       "detailLabel":  "컬러 · 제원 보기",
                       "quoteUrl":  "quote.html?model=SEAL",
                       "image":  "assets/seal.webp",
                       "alt":  "BYD 씰"
                   },
                   {
                       "model":  "TI7",
                       "category":  "ev-suv",
                       "tag":  "출시 예정 · EV",
                       "enName":  "BYD Ti-7",
                       "koName":  "Ti-7",
                       "desc":  "408마력 고출력과 493km 인증 주행거리를 갖춘 출시 예정 EV입니다.",
                       "rangeLabel":  "상온 복합 주행",
                       "rangeValue":  "493 km",
                       "priceLabel":  "출시 시 공개",
                       "detailUrl":  "models/ti7.html",
                       "detailLabel":  "인증 제원 보기",
                       "quoteUrl":  "quote.html",
                       "image":  "assets/ti7.webp",
                       "alt":  "BYD Ti-7"
                   }
               ],
    "vehicles":  [
                     {
                         "model":  "SEALION7",
                         "trim":  "SEALION7 RWD",
                         "price":  44900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "82.56 kWh",
                         "range":  "398km",
                         "dim":  "L 4830 - W 1925 - H 1620 / WB 2930",
                         "colors":  [
                                        "Shark Grey / Black",
                                        "Atlantis Gray / Black",
                                        "Aurora White / Black",
                                        "Cosmos Black / Black",
                                        "Shark Grey / Tahiti Blue",
                                        "Atlantis Gray / Tahiti Blue",
                                        "Aurora White / Tahiti Blue",
                                        "Cosmos Black / Tahiti Blue"
                                    ]
                     },
                     {
                         "model":  "SEALION7",
                         "trim":  "SEALION7 Plus",
                         "price":  46900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "82.56 kWh",
                         "range":  "398km",
                         "dim":  "L 4830 - W 1925 - H 1620 / WB 2930",
                         "colors":  [
                                        "Shark Grey / Black",
                                        "Atlantis Gray / Black",
                                        "Aurora White / Black",
                                        "Cosmos Black / Black",
                                        "Shark Grey / Tahiti Blue",
                                        "Atlantis Gray / Tahiti Blue",
                                        "Aurora White / Tahiti Blue",
                                        "Cosmos Black / Tahiti Blue"
                                    ]
                     },
                     {
                         "model":  "SEALION7",
                         "trim":  "SEALION7 AWD",
                         "price":  53900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  false,
                         "evTaxReductionEligible":  false,
                         "evTaxReductionLimit":  0,
                         "battery":  "82.56 kWh",
                         "range":  "384km",
                         "dim":  "L 4830 - W 1925 - H 1620 / WB 2930",
                         "colors":  [
                                        "Shark Grey / Black",
                                        "Atlantis Gray / Black",
                                        "Aurora White / Black",
                                        "Cosmos Black / Black",
                                        "Shark Grey / Tahiti Blue",
                                        "Atlantis Gray / Tahiti Blue",
                                        "Aurora White / Tahiti Blue",
                                        "Cosmos Black / Tahiti Blue"
                                    ],
                         "noSubsidy":  true,
                         "noEvTaxReduction":  true
                     },
                     {
                         "model":  "SEAL",
                         "trim":  "SEAL RWD 스탠다드",
                         "price":  39900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "82.56 kWh",
                         "range":  "449km",
                         "dim":  "L 4800 - W 1875 - H 1460 / WB 2920",
                         "colors":  [
                                        "Shark Grey / Black",
                                        "Atlantis Gray / Black",
                                        "Aurora White / Black",
                                        "Cosmos Black / Black"
                                    ]
                     },
                     {
                         "model":  "SEAL",
                         "trim":  "SEAL Plus RWD",
                         "price":  41900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "82.56 kWh",
                         "range":  "449km",
                         "dim":  "L 4800 - W 1875 - H 1460 / WB 2920",
                         "colors":  [
                                        "Shark Grey / Black",
                                        "Atlantis Gray / Black",
                                        "Aurora White / Black",
                                        "Cosmos Black / Black"
                                    ]
                     },
                     {
                         "model":  "SEAL",
                         "trim":  "SEAL Dynamic AWD",
                         "price":  46900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "82.56 kWh",
                         "range":  "407km",
                         "dim":  "L 4800 - W 1875 - H 1460 / WB 2920",
                         "colors":  [
                                        "Shark Grey / Black",
                                        "Atlantis Gray / Black",
                                        "Aurora White / Black",
                                        "Cosmos Black / Black"
                                    ]
                     },
                     {
                         "model":  "ATTO3",
                         "trim":  "ATTO3 Plus",
                         "price":  34900000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "60.48 kWh",
                         "range":  "321km",
                         "dim":  "L 4455 - W 1875 - H 1615 / WB 2720",
                         "colors":  [
                                        "Time Gray / Black",
                                        "Atlantis Gray / Black",
                                        "Ski White / Black",
                                        "Cosmos Black / Black",
                                        "Parkour Red / Black",
                                        "Athene Blue / Black",
                                        "Time Gray / Brown-Beige",
                                        "Atlantis Gray / Brown-Beige",
                                        "Ski White / Brown-Beige",
                                        "Cosmos Black / Brown-Beige",
                                        "Parkour Red / Brown-Beige",
                                        "Athene Blue / Brown-Beige"
                                    ]
                     },
                     {
                         "model":  "DOLPHIN",
                         "trim":  "DOLPHIN",
                         "price":  24500000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "49.92 kWh",
                         "range":  "307km",
                         "dim":  "L 4290 - W 1770 - H 1570 / WB 2700",
                         "colors":  [
                                        "Ski White / Black",
                                        "Sand White / Black"
                                    ]
                     },
                     {
                         "model":  "DOLPHIN",
                         "trim":  "DOLPHIN Active",
                         "price":  29200000,
                         "powertrain":  "EV",
                         "subsidyEligible":  true,
                         "evTaxReductionEligible":  true,
                         "evTaxReductionLimit":  1400000,
                         "battery":  "60.48 kWh",
                         "range":  "354km",
                         "dim":  "L 4290 - W 1770 - H 1570 / WB 2700",
                         "colors":  [
                                        "Ski White / Black",
                                        "Sand White / Black",
                                        "Time Grey \u0026 Ski White / Black",
                                        "Cosmos Black \u0026 Atlantis Grey / Black"
                                    ]
                     },
                     {
                         "model":  "SEALION6",
                         "trim":  "SEALION6 FWD",
                         "price":  37500000,
                         "powertrain":  "PHEV",
                         "subsidyEligible":  false,
                         "evTaxReductionEligible":  false,
                         "evTaxReductionLimit":  0,
                         "battery":  "18.3 kWh",
                         "range":  "1000km",
                         "dim":  "L 4775 - W 1890 - H 1670 / WB 2765",
                         "colors":  [
                                        "Aurora White / Black",
                                        "Cosmos Black / Black",
                                        "Time Gray / Black",
                                        "Stone Gray / Black",
                                        "Aurora White / Black \u0026 Brown",
                                        "Cosmos Black / Black \u0026 Brown",
                                        "Time Gray / Black \u0026 Brown",
                                        "Stone Gray / Black \u0026 Brown"
                                    ]
                     },
                     {
                         "model":  "SEALION6",
                         "trim":  "SEALION6 AWD",
                         "price":  41900000,
                         "powertrain":  "PHEV",
                         "subsidyEligible":  false,
                         "evTaxReductionEligible":  false,
                         "evTaxReductionLimit":  0,
                         "battery":  "26.6 kWh",
                         "range":  "900km",
                         "dim":  "L 4775 - W 1890 - H 1670 / WB 2765",
                         "colors":  [
                                        "Aurora White / Black",
                                        "Cosmos Black / Black",
                                        "Time Gray / Black",
                                        "Stone Gray / Black",
                                        "Aurora White / Black \u0026 Brown",
                                        "Cosmos Black / Black \u0026 Brown",
                                        "Time Gray / Black \u0026 Brown",
                                        "Stone Gray / Black \u0026 Brown"
                                    ]
                     }
                 ]
},
  subsidies: {
    "statusLabels":  {
                         "open":  "접수 가능",
                         "low":  "잔여 소량",
                         "closed":  "마감"
                     },
    "regions":  [
                    {
                        "sido":  "서울",
                        "sigungu":  "서울특별시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "부산",
                        "sigungu":  "부산광역시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "대구",
                        "sigungu":  "대구광역시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "인천",
                        "sigungu":  "인천광역시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "광주",
                        "sigungu":  "광주광역시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "대전",
                        "sigungu":  "대전광역시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "울산",
                        "sigungu":  "울산광역시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "세종",
                        "sigungu":  "세종특별자치시",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "수원",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         520000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           630000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            630000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            700000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            700000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               620000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      450000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             550000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "성남",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         560000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           680000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            680000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            760000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            760000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               670000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      490000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             590000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "의정부",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         460000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           550000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            550000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            610000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            610000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      390000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             480000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "안양",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         530000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           640000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            640000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            710000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            710000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      460000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             560000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "부천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "광명",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         880000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1060000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1060000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1180000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1180000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1050000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      760000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             920000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "평택",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "동두천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         700000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           850000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            850000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            940000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            940000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               840000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      610000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             730000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "안산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           600000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            600000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               600000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      430000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             520000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "고양",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           600000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            600000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               600000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      430000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             520000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "과천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "구리",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "남양주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "오산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         580000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           700000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            700000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            780000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            780000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               700000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             610000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "시흥",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           600000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            600000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               600000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      430000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             520000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "군포",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         600000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           730000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            730000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            810000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            810000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               720000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      520000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             630000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "의왕",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "하남",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "용인",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         540000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            730000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            730000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               650000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      470000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             570000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "파주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "이천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "안성",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         750000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           910000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            910000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1010000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1010000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               900000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      650000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             790000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "김포",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           600000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            600000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               600000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      430000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             520000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "화성",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         420000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           500000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            500000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            560000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            560000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               500000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      360000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             440000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "광주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         370000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           450000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            450000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      320000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             390000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "양주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         520000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           630000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            630000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            700000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            700000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               620000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      450000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             550000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "포천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           600000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            600000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            670000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               600000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      430000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             520000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "여주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         860000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1040000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1040000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1160000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1160000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1040000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      750000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             910000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "연천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1190000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1440000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1440000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1600000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1600000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1430000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1030000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1250000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "가평군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         840000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1010000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1010000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1120000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1120000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1000000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      720000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             880000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경기",
                        "sigungu":  "양평군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         840000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1010000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1010000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1120000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1120000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1000000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      720000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             880000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "춘천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "원주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "강릉",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "동해",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "태백",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "속초",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "삼척",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "홍천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "횡성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "영월군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "평창군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "정선군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "철원군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "화천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "양구군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "인제군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "고성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "강원",
                        "sigungu":  "양양군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         630000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           760000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            760000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            840000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               750000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      540000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             660000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "청주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "충주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "제천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "보은군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "옥천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "증평군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "영동군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "진천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "괴산군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "음성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충북",
                        "sigungu":  "단양군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "천안",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "공주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "보령",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "아산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "서산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "계룡",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "당진",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "금산군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "부여군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "서천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "청양군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "홍성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "예산군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "충남",
                        "sigungu":  "태안군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1300000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1570000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1570000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1750000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1130000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1370000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "전주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "군산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "익산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "정읍",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "남원",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "김제",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "완주군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "진안군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "무주군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "장수군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "임실군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "순창군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "고창군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전북",
                        "sigungu":  "부안군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1360000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1650000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1650000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1830000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1640000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1180000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1430000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "목포",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1500000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1500000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1500000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "여수",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1500000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1500000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1500000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "순천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1500000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1500000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1500000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "나주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "광양",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1500000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1500000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1500000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1500000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "담양군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1680000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2020000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2020000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2250000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2250000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2010000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1450000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1760000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "곡성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "구례군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1620000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1960000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1960000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2180000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2180000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1950000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1400000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1700000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "고흥군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1890000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2280000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2280000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2530000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2530000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2260000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1630000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1980000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "보성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1890000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2280000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2280000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2530000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2530000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2260000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1630000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1980000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "화순군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "장흥군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1680000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2020000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2020000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2250000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2250000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2010000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1450000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1760000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "강진군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1680000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2020000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2020000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2250000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2250000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2010000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1450000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1760000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "해남군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         2760000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           3020000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            3020000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            3190000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            3190000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               3010000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      2590000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             2820000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "영암군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         2380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2680000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2680000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2560000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      2260000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             2420000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "무안군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "함평군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1470000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1770000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1770000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1970000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1970000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1760000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1270000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1540000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "영광군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1510000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1820000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1820000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2020000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2020000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1810000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1580000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "장성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1500000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1500000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "완도군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1890000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2280000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2280000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2530000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2530000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2260000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1630000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1980000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "진도군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         2760000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           3020000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            3020000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            3190000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            3190000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               3010000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      2590000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             2820000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "전남",
                        "sigungu":  "신안군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1260000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1520000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1520000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1690000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1510000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1090000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1320000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "포항",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "경주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "김천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "안동",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "구미",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "영주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "영천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "상주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "문경",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "경산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "의성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "청송군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "영양군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "영덕군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "청도군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "고령군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "성주군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "칠곡군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "예천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "봉화군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "울진군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1290000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1560000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1560000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1740000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1550000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1120000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1350000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경북",
                        "sigungu":  "울릉군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         2380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           2870000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            2870000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            3190000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            3190000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               2850000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      2060000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             2490000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "창원",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "진주",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "통영",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1200000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1440000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1440000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1610000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1610000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1430000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1040000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1250000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "사천",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         450000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           540000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            540000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            600000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            600000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               530000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      390000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             470000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "김해",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "밀양",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         520000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           600000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            600000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            680000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            680000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               600000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      440000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             520000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "거제",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         450000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           540000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            540000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            600000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            600000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               530000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      390000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             470000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "양산",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               450000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "의령군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "함안군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "창녕군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         910000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1050000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1050000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1190000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1190000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1050000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      770000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             910000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "고성군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "남해군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "하동군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "산청군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         380000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           460000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            460000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            510000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               460000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             400000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "함양군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         480000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           580000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            580000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            640000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            640000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               570000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      420000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             500000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "거창군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         790000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           940000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            940000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1050000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1050000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               940000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      680000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             820000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "경남",
                        "sigungu":  "합천군",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         1540000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1850000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1850000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            2060000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            2060000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1840000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      1330000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             1610000
                                                         ]
                                  }
                    },
                    {
                        "sido":  "제주",
                        "sigungu":  "제주특별자치도",
                        "status":  "open",
                        "statusNote":  "",
                        "rates":  {
                                      "ATTO3 Plus":  [
                                                         1260000,
                                                         870000
                                                     ],
                                      "SEALION7 RWD":  [
                                                           1520000,
                                                           1050000
                                                       ],
                                      "SEALION7 Plus":  [
                                                            1520000,
                                                            1050000
                                                        ],
                                      "SEAL RWD 스탠다드":  [
                                                            1690000,
                                                            1160000
                                                        ],
                                      "SEAL Plus RWD":  [
                                                            1690000,
                                                            1160000
                                                        ],
                                      "SEAL Dynamic AWD":  [
                                                               1510000,
                                                               1040000
                                                           ],
                                      "DOLPHIN":  [
                                                      1090000,
                                                      750000
                                                  ],
                                      "DOLPHIN Active":  [
                                                             1320000,
                                                             910000
                                                         ]
                                  }
                    }
                ]
},
  finance: {
    "provider":  "삼성카드 다이렉트 오토",
    "defaults":  {
                     "principal":  10000000,
                     "downPay":  10000000,
                     "termIndex":  2,
                     "cbRate":  1,
                     "selectedModel":  "DOLPHIN"
                 },
    "models":  [
                   "DOLPHIN",
                   "ATTO3",
                   "SEAL",
                   "SEALION7",
                   "SEALION6"
               ],
    "basicTerms":  [
                       {
                           "months":  12,
                           "rate":  4.5
                       },
                       {
                           "months":  24,
                           "rate":  4.6
                       },
                       {
                           "months":  36,
                           "rate":  4.7
                       },
                       {
                           "months":  48,
                           "rate":  4.7
                       },
                       {
                           "months":  60,
                           "rate":  4.8
                       }
                   ],
    "dolphinPromo":  {
                         "label":  "BYD 돌핀 프로모션",
                         "periodText":  "26.12.01~12.31",
                         "noticeText":  "BYD DOLPHIN 전용 금리 적용 중 (26.12.01~12.31, 카드 승인일 기준) · 현재 할부원금 기준 구간이 자동 반영되었습니다.",
                         "subText":  "26.12.01~12.31 원금구간별 금리",
                         "tiersByMonth":  {
                                              "12":  [
                                                         {
                                                             "maxPrincipal":  null,
                                                             "rate":  0
                                                         }
                                                     ],
                                              "24":  [
                                                         {
                                                             "maxPrincipal":  20000000,
                                                             "rate":  0
                                                         },
                                                         {
                                                             "maxPrincipal":  26000000,
                                                             "rate":  0.7
                                                         },
                                                         {
                                                             "maxPrincipal":  null,
                                                             "rate":  1.2
                                                         }
                                                     ],
                                              "36":  [
                                                         {
                                                             "maxPrincipal":  14500000,
                                                             "rate":  0
                                                         },
                                                         {
                                                             "maxPrincipal":  20000000,
                                                             "rate":  1.4
                                                         },
                                                         {
                                                             "maxPrincipal":  26000000,
                                                             "rate":  2.2
                                                         },
                                                         {
                                                             "maxPrincipal":  null,
                                                             "rate":  2.4
                                                         }
                                                     ],
                                              "48":  [
                                                         {
                                                             "maxPrincipal":  14500000,
                                                             "rate":  1.3
                                                         },
                                                         {
                                                             "maxPrincipal":  20000000,
                                                             "rate":  2.2
                                                         },
                                                         {
                                                             "maxPrincipal":  26000000,
                                                             "rate":  2.8
                                                         },
                                                         {
                                                             "maxPrincipal":  null,
                                                             "rate":  3
                                                         }
                                                     ],
                                              "60":  [
                                                         {
                                                             "maxPrincipal":  14500000,
                                                             "rate":  2.1
                                                         },
                                                         {
                                                             "maxPrincipal":  20000000,
                                                             "rate":  2.9
                                                         },
                                                         {
                                                             "maxPrincipal":  26000000,
                                                             "rate":  3.3
                                                         },
                                                         {
                                                             "maxPrincipal":  null,
                                                             "rate":  3.5
                                                         }
                                                     ]
                                          }
                     },
    "cashback":  {
                     "basicRates":  [
                                        1,
                                        1.5,
                                        2
                                    ],
                     "dolphinEvent":  {
                                          "rate":  5,
                                          "label":  "돌핀 5.0% 이벤트",
                                          "badgeText":  "돌핀 5.0% 이벤트 적용",
                                          "resultLabel":  "돌핀 5.0% 이벤트 캐시백",
                                          "periodText":  "26.12.01~12.31",
                                          "minAmount":  10000000,
                                          "noticeText":  "BYD DOLPHIN 5.0% 캐시백 이벤트 적용 (기본 1.0% + 이벤트 추가 4.0%, 26.12.01~12.31) · 다이렉트 오토 카드일시불 1,000만원 이상 결제 기준이며, 할부/무이자 혜택과 중복 시 이벤트 추가 캐시백(4.0%)은 제외됩니다."
                                      },
                     "sealion6Event":  {
                                           "rate":  4,
                                           "targetModel":  "SEALION6",
                                           "targetTrimLabel":  "BYD SEALION 6 DM-i FWD",
                                           "label":  "씨라이언 6 DM-i FWD +4.0% 추가 캐시백 (할부+일시불)",
                                           "badgeText":  "씨라이언6 +4.0% 추가 캐시백",
                                           "resultLabel":  "총 캐시백 혜택 (선납금 + 씨라이언6 4.0%)",
                                           "periodText":  "26.12.07~12.31",
                                           "applyToTotalPayment":  true,
                                           "payoutText":  "카드 승인일 익월 세 번째 목요일 결제계좌 입금 (1인 1회)",
                                           "noticeText":  "BYD SEALION 6 DM-i FWD 구매 찬스 적용 (26.12.07~12.31, 카드 승인일 기준) · 다이렉트 오토(카드할부/오토할부/카드일시불) 총 결제금액의 4.0% 추가 캐시백이 제공됩니다 (1인 1회, 익월 세 번째 목요일 입금 · AWD 트림 및 타 제휴금융사 혜택 중복 제외)."
                                       }
                 },
    "footerNote":  "BYD DOLPHIN 프로모션(2026.12.01~2026.12.31) 및 BYD SEALION 6 DM-i FWD 추가 캐시백(2026.12.07~2026.12.31)은 카드 승인일 기준 행사 기간 및 상품 조건에 따라 달라질 수 있습니다."
  },
  hanaLease: {
    "version": "2026.12.29-v3",
    "displayDate": "2026.12 기준",
    "productName": "운용리스",
    "providerName": "하나캐피탈",
    "rates": {
      "irrAnnual": 0.0534,
      "depositDiscAnnual": 0.0534,
      "baseAffiliateFeePct": 0.752,
      "highRvStepFeePct": 0.11,
      "defaultCommissionPct": 5.0,
      "maxCommissionPct": 9.4,
      "commissionStepPct": 1.0,
      "maxDepositPrepaySumPct": 50,
      "maxRvDepPrepayTotalPct": 100
    },
    "limits": {
      "terms": [36, 48, 60],
      "defaultSelectedTerms": [48, 60],
      "mileageOptions": [20000, 30000],
      "defaultMileage": 20000,
      "rvPenalty30k": 7,
      "minRvByTerm": { "36": 30, "48": 25, "60": 16 },
      "rvMinPct": 10,
      "rvMaxPct": 80
    },
    "defaults": {
      "includeSideCost": true,
      "deliveryCost": 72600,
      "regCost": 66900,
      "stampDutySeparate": 5000,
      "evTax": {
        "regTaxRate": 0.05,
        "acqTaxRate": 0.02,
        "vatDivisor": 1.1,
        "reductionLimit": 1400000,
        "roundUnit": 10
      }
    },
    "interestSubsidyRules": {
      "SEALION 6": {
        "label": "SEALION 6 DM-i 및 AWD",
        "maxAmount": 1520000,
        "fwdOnly": false,
        "note": "씨라이언 6 DM-i (FWD · AWD) 이자지원금 최대 1,520,000원 (월별 프로모션 변동 가능)"
      },
      "Dolphin": {
        "label": "Dolphin 및 Dolphin Active",
        "maxAmount": 1260000,
        "fwdOnly": false,
        "note": "돌핀 · 돌핀 액티브 이자지원금 최대 1,260,000원 (월별 프로모션 변동 가능)"
      }
    },
    "trims": [
      { "id": "atto3_plus", "code": "ATTO3", "vehicleTrimKey": "ATTO3 Plus", "baseModel": "ATTO 3", "trim": "ATTO 3 Plus", "fullName": "BYD ATTO 3 전기 ATTO 3 Plus", "price": 34900000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 1650000, "interestSupport": 0, "rv20": { "36": 56, "48": 50, "60": 44 }, "stdRv20": { "36": 47, "48": 41, "60": 35 }, "extColors": ["선택없음", "Ski White", "Parkour Red", "Cosmos Black", "Time Grey", "Atlantis Gray", "Athene Blue"], "intColors": ["선택없음", "Beige+Brown", "Grey", "Black"], "promoNote": "" },
      { "id": "atto3_std", "code": "ATTO3", "vehicleTrimKey": "ATTO3", "baseModel": "ATTO 3", "trim": "ATTO 3 (26MY)", "fullName": "BYD ATTO 3 전기 ATTO 3", "price": 33500000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 1650000, "interestSupport": 0, "rv20": { "36": 56, "48": 50, "60": 44 }, "stdRv20": { "36": 47, "48": 41, "60": 35 }, "extColors": ["선택없음", "Ski White", "Cosmos Black", "Time Grey", "Atlantis Gray"], "intColors": ["선택없음", "Black"], "promoNote": "" },
      { "id": "seal_rwd", "code": "SEAL", "vehicleTrimKey": "SEAL RWD 스탠다드", "baseModel": "SEAL", "trim": "SEAL RWD", "fullName": "BYD SEAL 전기 RWD", "price": 39900000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 2210000, "interestSupport": 0, "rv20": { "36": 57, "48": 51, "60": 45 }, "stdRv20": { "36": 50, "48": 44, "60": 38 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Atlantis Gray", "Shark Gray"], "intColors": ["선택없음", "Thaumas Black"], "promoNote": "SEAL RWD · Plus RWD 동일 잔존가치율(57/51/45%) 및 환경공단 지원금 적용" },
      { "id": "seal_plus", "code": "SEAL", "vehicleTrimKey": "SEAL Plus RWD", "baseModel": "SEAL", "trim": "SEAL Plus RWD", "fullName": "BYD SEAL 전기 Plus RWD", "price": 41900000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 2210000, "interestSupport": 0, "rv20": { "36": 57, "48": 51, "60": 45 }, "stdRv20": { "36": 50, "48": 44, "60": 38 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Atlantis Gray", "Shark Gray"], "intColors": ["선택없음", "Thaumas Black"], "promoNote": "SEAL RWD · Plus RWD 동일 잔존가치율(57/51/45%) 및 환경공단 지원금 적용" },
      { "id": "sealion7_rwd", "code": "SEALION7", "vehicleTrimKey": "SEALION7 RWD", "baseModel": "SEALION 7", "trim": "SEALION 7", "fullName": "BYD SEALION 7 전기 SEALION 7", "price": 44900000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 1970000, "interestSupport": 0, "rv20": { "36": 59, "48": 53, "60": 47 }, "stdRv20": { "36": 52, "48": 46, "60": 40 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Atlantis Gray", "Shark Gray"], "intColors": ["선택없음", "Tahiti Blue", "Thaumas Black", "Black"], "promoNote": "" },
      { "id": "sealion7_plus", "code": "SEALION7", "vehicleTrimKey": "SEALION7 Plus", "baseModel": "SEALION 7", "trim": "SEALION 7 Plus", "fullName": "BYD SEALION 7 전기 SEALION 7 Plus", "price": 46900000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 1970000, "interestSupport": 0, "rv20": { "36": 59, "48": 53, "60": 47 }, "stdRv20": { "36": 52, "48": 46, "60": 40 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Atlantis Gray", "Shark Gray"], "intColors": ["선택없음", "Tahiti Blue", "Thaumas Black", "Black"], "promoNote": "" },
      { "id": "sealion7_awd", "code": "SEALION7", "vehicleTrimKey": "SEALION7 AWD", "baseModel": "SEALION 7", "trim": "SEALION 7 Dynamic AWD", "fullName": "BYD SEALION 7 전기 SEALION 7 Dynamic AWD", "price": 53900000, "isPhev": false, "noEvTaxReduction": true, "ecoDiscount": 0, "interestSupport": 0, "rv20": { "36": 59, "48": 53, "60": 47 }, "stdRv20": { "36": 52, "48": 46, "60": 40 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Atlantis Gray", "Shark Gray"], "intColors": ["선택없음", "Tahiti Blue", "Thaumas Black", "Black"], "promoNote": "SEALION 7 Dynamic AWD는 전기차 보조금 및 취득세 감면 미대상(취득세 7%) 트림이며 잔존가치율(59/53/47%)은 Plus와 동일합니다." },
      { "id": "dolphin_std", "code": "DOLPHIN", "vehicleTrimKey": "DOLPHIN", "baseModel": "Dolphin", "trim": "DOLPHIN", "fullName": "BYD Dolphin 전기 Dolphin", "price": 24500000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 1420000, "interestSupport": 1260000, "rv20": { "36": 56, "48": 50, "60": 44 }, "stdRv20": { "36": 47, "48": 41, "60": 35 }, "extColors": ["선택없음", "Ski White", "Sand White"], "intColors": ["선택없음", "Grey & Black"], "promoNote": "돌핀 이자지원금 최대 126만원 기본 반영 중 (월별 변동 시 직접 수정 가능)" },
      { "id": "dolphin_act", "code": "DOLPHIN", "vehicleTrimKey": "DOLPHIN Active", "baseModel": "Dolphin", "trim": "DOLPHIN Active", "fullName": "BYD Dolphin 전기 Dolphin Active", "price": 29200000, "isPhev": false, "noEvTaxReduction": false, "ecoDiscount": 1720000, "interestSupport": 1260000, "rv20": { "36": 56, "48": 50, "60": 44 }, "stdRv20": { "36": 47, "48": 41, "60": 35 }, "extColors": ["선택없음", "Ski White", "Sand White", "Time Grey & Ski White", "Cosmos Black & Atlantis Gray"], "intColors": ["선택없음", "Grey & Black"], "promoNote": "돌핀 액티브 이자지원금 최대 126만원 기본 반영 중 (월별 변동 시 직접 수정 가능)" },
      { "id": "sealion6_fwd", "code": "SEALION6", "vehicleTrimKey": "SEALION6 FWD", "baseModel": "SEALION 6", "trim": "SEALION 6 DM-i", "fullName": "BYD SEALION 6 DM-i 가솔린 1.5 PHEV DM-i", "price": 37500000, "isPhev": true, "noEvTaxReduction": true, "ecoDiscount": 0, "interestSupport": 1520000, "rv20": { "36": 58, "48": 52, "60": 46 }, "stdRv20": { "36": 48, "48": 42, "60": 36 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Stone Grey", "Time Grey"], "intColors": ["선택없음", "Black / Brown", "Black"], "promoNote": "씨라이언 6 DM-i FWD 이자지원금 최대 152만원 기본 반영 중 (월별 변동 시 직접 수정 가능)" },
      { "id": "sealion6_awd", "code": "SEALION6", "vehicleTrimKey": "SEALION6 AWD", "baseModel": "SEALION 6", "trim": "SEALION 6 AWD", "fullName": "BYD SEALION 6 DM-i 가솔린 1.5 PHEV DM-i AWD", "price": 41900000, "isPhev": true, "noEvTaxReduction": true, "ecoDiscount": 0, "interestSupport": 1520000, "rv20": { "36": 58, "48": 52, "60": 46 }, "stdRv20": { "36": 48, "48": 42, "60": 36 }, "extColors": ["선택없음", "Aurora White", "Cosmos Black", "Stone Grey", "Time Grey"], "intColors": ["선택없음", "Black / Brown", "Black"], "promoNote": "씨라이언 6 DM-i AWD 이자지원금 최대 152만원 기본 반영 중 (월별 변동 시 직접 수정 가능)" }
    ],
    "documents": {
      "individual": "운전면허증 사본 / 재직증명서 / 원천징수영수증 / 자동이체통장 사본 / 소득금액증명원 / 재산세과세표준증명원 / 자격증 사본 (전문직 한정)",
      "soleProprietor": "운전면허증 사본 / 사업자등록증 사본 / 부가가치과세표준증명원",
      "corporate": "사업자등록증 사본 / 법인등기부등본 1부 / 법인인감증명서 1통 / 최근 2개년도 재무제표 / 주주명부 / 자동이체통장 사본 / 대표이사 신분증 사본 / 대표이사 인감증명서 1통 / 대표이사 재산세과세표준증명원",
      "notes": [
        "※ (개인/법인) 인감증명서, 주민등록등본, 법인등기부등본은 계약체결시점 3개월 이내 발급분만 인정합니다.",
        "※ 연대보증인 필요서류도 동일합니다."
      ]
    },
    "leaseNotices": [
      "상기 견적은 차량가격의 변동 및 리스조건에 따라 변경될 수 있으며, 리스계약 체결 시 확정됩니다.",
      "차량 반납 시 주행거리 및 차량상태에 따라 감가 금액이 발생할 수 있습니다.",
      "중도해지 및 승계시 수수료와 부대비용이 발생합니다.",
      "자동차세는 고객 별도 부담이며, 대출 진행시 인지대 비용 5,000원이 별도 발생합니다."
    ]
  }
};