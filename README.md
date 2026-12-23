# US Multi-State WARN Act Layoff & Plant Closure Dataset (Daily Sample)

Updated automatically on **2026-12-23** by **[WarnPulse](https://warnpulse.cloud.run)** — tracking **687 verified WARN filings** covering **76,252 impacted workers** across **10 US states**.

> **Need the full multi-state CSV archive, 07:00 ET filtered email digests, or instant Slack / Clay / CRM JSON webhooks?**
> Unlock full dataset access & live REST API keys at **[https://warnpulse.cloud.run/#pricing](https://warnpulse.cloud.run/#pricing)** (starting at $29/mo).

## Monitored State Coverage

| State | Indexed Filings | Workers Impacted | Latest Filing | Full State Preview |
| :--- | ---: | ---: | :---: | :--- |
| **Indiana (IN)** | 80 | 10,563 | `2026-11-12` | [Live IN Dataset →](https://warnpulse.cloud.run/states/in) |
| **Maryland (MD)** | 78 | 6,569 | `2026-12-03` | [Live MD Dataset →](https://warnpulse.cloud.run/states/md) |
| **North Carolina (NC)** | 73 | 7,866 | `2026-12-22` | [Live NC Dataset →](https://warnpulse.cloud.run/states/nc) |
| **Nebraska (NE)** | 50 | 11,917 | `2026-12-04` | [Live NE Dataset →](https://warnpulse.cloud.run/states/ne) |
| **New York (NY)** | 67 | 0 | `2025-03-31` | [Live NY Dataset →](https://warnpulse.cloud.run/states/ny) |
| **Oregon (OR)** | 20 | 1,916 | `2026-12-08` | [Live OR Dataset →](https://warnpulse.cloud.run/states/or) |
| **South Dakota (SD)** | 80 | 9,246 | `2026-08-10` | [Live SD Dataset →](https://warnpulse.cloud.run/states/sd) |
| **Texas (TX)** | 80 | 11,980 | `2026-12-08` | [Live TX Dataset →](https://warnpulse.cloud.run/states/tx) |
| **Utah (UT)** | 80 | 10,615 | `2026-10-30` | [Live UT Dataset →](https://warnpulse.cloud.run/states/ut) |
| **Wisconsin (WI)** | 79 | 5,580 | `2026-12-21` | [Live WI Dataset →](https://warnpulse.cloud.run/states/wi) |

## Free Evaluation Sample & REST API

- **Daily Sample CSV (2 newest rows/state):** [`data/warnpulse-sample.csv`](./data/warnpulse-sample.csv) (or live at `https://warnpulse.cloud.run/api/v1/sample.csv`)
- **OpenAPI 3.1 Specification:** [`openapi.json`](./openapi.json) (or live at `https://warnpulse.cloud.run/openapi.json`)
- **Sector Feeds:**
  - [Manufacturing & Industrial WARN Filings](https://warnpulse.cloud.run/industries/manufacturing)
  - [Healthcare & Clinical WARN Filings](https://warnpulse.cloud.run/industries/healthcare-social)
  - [Logistics & Warehouse Closures](https://warnpulse.cloud.run/industries/logistics-warehousing)
  - [Permanent Plant & Facility Closures](https://warnpulse.cloud.run/industries/plant-closures)

```bash
curl -s -H "x-api-key: wp_live_YOUR_KEY" \
  "https://warnpulse.cloud.run/api/v1/filings?state=TX,NC,IN,WI&min_employees=50"
```
