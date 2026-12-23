# US Multi-State WARN Act Layoff & Plant Closure Dataset (Daily Sample)

Updated automatically on **2026-12-23** by **[WarnPulse](https://warnpulse.cloud.run)** — tracking **1,359 verified WARN filings** covering **136,089 impacted workers** across **25 US states**.

> **Need the full multi-state CSV archive, 07:00 ET filtered email digests, or instant Slack / Clay / CRM JSON webhooks?**
> Unlock full dataset access & live REST API keys at **[https://warnpulse.cloud.run/#pricing](https://warnpulse.cloud.run/#pricing)** (starting at $29/mo).

## Monitored State Coverage

| State | Indexed Filings | Workers Impacted | Latest Filing | Full State Preview |
| :--- | ---: | ---: | :---: | :--- |
| **Alaska (AK)** | 66 | 9,609 | `2026-07-06` | [Live AK Dataset →](https://warnpulse.cloud.run/states/ak) |
| **Arizona (AZ)** | 25 | 0 | `2026-12-18` | [Live AZ Dataset →](https://warnpulse.cloud.run/states/az) |
| **District of Columbia (DC)** | 7 | 628 | `2026-11-10` | [Live DC Dataset →](https://warnpulse.cloud.run/states/dc) |
| **Delaware (DE)** | 25 | 0 | `2026-11-12` | [Live DE Dataset →](https://warnpulse.cloud.run/states/de) |
| **Hawaii (HI)** | 19 | 0 | `2026-12-08` | [Live HI Dataset →](https://warnpulse.cloud.run/states/hi) |
| **Iowa (IA)** | 75 | 2,657 | `2026-12-03` | [Live IA Dataset →](https://warnpulse.cloud.run/states/ia) |
| **Idaho (ID)** | 25 | 0 | `2026-12-21` | [Live ID Dataset →](https://warnpulse.cloud.run/states/id) |
| **Indiana (IN)** | 80 | 10,563 | `2026-11-12` | [Live IN Dataset →](https://warnpulse.cloud.run/states/in) |
| **Kansas (KS)** | 24 | 0 | `2026-12-01` | [Live KS Dataset →](https://warnpulse.cloud.run/states/ks) |
| **Maryland (MD)** | 79 | 6,594 | `2026-12-21` | [Live MD Dataset →](https://warnpulse.cloud.run/states/md) |
| **Maine (ME)** | 25 | 0 | `2026-09-09` | [Live ME Dataset →](https://warnpulse.cloud.run/states/me) |
| **Montana (MT)** | 46 | 4,205 | `225-11-17` | [Live MT Dataset →](https://warnpulse.cloud.run/states/mt) |
| **North Carolina (NC)** | 73 | 7,866 | `2026-12-22` | [Live NC Dataset →](https://warnpulse.cloud.run/states/nc) |
| **Nebraska (NE)** | 50 | 11,917 | `2026-12-04` | [Live NE Dataset →](https://warnpulse.cloud.run/states/ne) |
| **New Jersey (NJ)** | 79 | 9,969 | `2026-12-01` | [Live NJ Dataset →](https://warnpulse.cloud.run/states/nj) |
| **New York (NY)** | 67 | 0 | `2025-03-31` | [Live NY Dataset →](https://warnpulse.cloud.run/states/ny) |
| **Ohio (OH)** | 80 | 9,486 | `2026-12-21` | [Live OH Dataset →](https://warnpulse.cloud.run/states/oh) |
| **Oregon (OR)** | 20 | 1,916 | `2026-12-08` | [Live OR Dataset →](https://warnpulse.cloud.run/states/or) |
| **Pennsylvania (PA)** | 80 | 11,194 | `2026-12-17` | [Live PA Dataset →](https://warnpulse.cloud.run/states/pa) |
| **South Dakota (SD)** | 80 | 9,246 | `2026-08-10` | [Live SD Dataset →](https://warnpulse.cloud.run/states/sd) |
| **Texas (TX)** | 80 | 11,980 | `2026-12-08` | [Live TX Dataset →](https://warnpulse.cloud.run/states/tx) |
| **Utah (UT)** | 80 | 10,615 | `2026-10-30` | [Live UT Dataset →](https://warnpulse.cloud.run/states/ut) |
| **Virginia (VA)** | 80 | 9,537 | `2026-12-15` | [Live VA Dataset →](https://warnpulse.cloud.run/states/va) |
| **Washington (WA)** | 15 | 2,527 | `2026-12-18` | [Live WA Dataset →](https://warnpulse.cloud.run/states/wa) |
| **Wisconsin (WI)** | 79 | 5,580 | `2026-12-21` | [Live WI Dataset →](https://warnpulse.cloud.run/states/wi) |

## Free Evaluation Sample, ChatGPT Action & REST API

- **Daily Sample CSV (2 newest rows/state):** [`data/warnpulse-sample.csv`](./data/warnpulse-sample.csv) (or live at `https://warnpulse.cloud.run/api/v1/sample.csv`)
- **ChatGPT Custom GPT Action Spec (No-Auth Preview):** [`chatgpt-openapi.json`](./chatgpt-openapi.json) (or import `https://warnpulse.cloud.run/chatgpt-openapi.json` directly in ChatGPT GPT Builder)
- **Full REST API OpenAPI 3.1 Specification:** [`openapi.json`](./openapi.json) (or live at `https://warnpulse.cloud.run/openapi.json`)
- **AI / Search Discovery Index:** `https://warnpulse.cloud.run/llms.txt`
- **Sector Feeds:**
  - [Manufacturing & Industrial WARN Filings](https://warnpulse.cloud.run/industries/manufacturing)
  - [Healthcare & Clinical WARN Filings](https://warnpulse.cloud.run/industries/healthcare-social)
  - [Logistics & Warehouse Closures](https://warnpulse.cloud.run/industries/logistics-warehousing)
  - [Permanent Plant & Facility Closures](https://warnpulse.cloud.run/industries/plant-closures)

```bash
curl -s -H "x-api-key: wp_live_YOUR_KEY" \
  "https://warnpulse.cloud.run/api/v1/filings?state=TX,NC,IN,WI,AZ&min_employees=50"
```
