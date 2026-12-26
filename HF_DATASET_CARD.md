---
license: cc-by-4.0
task_categories:
  - tabular-classification
  - time-series-forecasting
tags:
  - warn-act
  - layoffs
  - labor-market
  - commercial-real-estate
  - supply-chain
  - economics
  - united-states
pretty_name: US 50-State + DC WARN Act Mass Layoff & Plant Closure Filings (Daily Sample)
size_categories:
  - n<1K
---

# US Multi-State WARN Act Layoff & Plant Closure Dataset & Remote MCP Server

Updated automatically on **2026-12-26** by **[WarnPulse](https://warnpulsedata.com)** — tracking **2,910 verified WARN filings** covering **299,508 impacted workers** across **all 51 US jurisdictions (50 States + DC)**.

> **Need the full multi-state CSV archive, 07:00 ET filtered email digests, or instant Slack / Clay / CRM JSON webhooks?**
> Unlock full dataset access & live REST/MCP API keys at **[https://warnpulsedata.com/#pricing](https://warnpulsedata.com/#pricing)** (starting at $29/mo).

## Zero-Install Remote MCP Server (Claude, Cursor, Windsurf, Cline & AI Agents)

Connect any Model Context Protocol client directly to our hosted Streamable HTTP endpoint (works immediately with **zero auth** for 5-row previews; pass `x-api-key` for full 51-jurisdiction exports):

```json
{
  "mcpServers": {
    "warnpulse": {
      "url": "https://warnpulsedata.com/api/mcp"
    }
  }
}
```

- **MCP Tools:** `search_company_warn_notices`, `list_recent_state_warn_filings`, `get_us_warn_coverage_summary`
- **MCP Discovery Manifests:** [`server.json`](./server.json) · `https://warnpulsedata.com/.well-known/mcp.json`
- **Editorial Analysis & Q1 2027 Reports:** [WarnPulse Data Desk](https://warnpulsedata.wordpress.com)
- **Free Live Embeddable HTML Tickers:** [https://warnpulsedata.com/widgets](https://warnpulsedata.com/widgets)

### Local `stdio` Installation & Glama MCP Directory

[![athayward/us-warn-layoff-notices MCP server](https://glama.ai/mcp/servers/athayward/us-warn-layoff-notices/badges/score.svg)](https://glama.ai/mcp/servers/athayward/us-warn-layoff-notices)

You can also run the open-source `stdio` bridge locally via `npx` or Docker, or inspect it on the [WarnPulse Glama MCP Server listing](https://glama.ai/mcp/servers/athayward/us-warn-layoff-notices), where you can:
- Browse the server's tool schemas and check its quality score
- Test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

```json
{
  "mcpServers": {
    "warnpulse": {
      "command": "npx",
      "args": ["-y", "github:athayward/us-warn-layoff-notices"],
      "env": {
        "WARNPULSE_API_KEY": "wp_live_optional_paid_key"
      }
    }
  }
}
```

## Monitored State Coverage

| State | Indexed Filings | Workers Impacted | Latest Filing | Full State Preview |
| :--- | ---: | ---: | :---: | :--- |
| **Alaska (AK)** | 66 | 9,609 | `2026-07-06` | [Live AK Dataset →](https://warnpulsedata.com/states/ak) |
| **Alabama (AL)** | 80 | 9,645 | `2026-12-08` | [Live AL Dataset →](https://warnpulsedata.com/states/al) |
| **Arkansas (AR)** | 3 | 0 | `2019-06-04` | [Live AR Dataset →](https://warnpulsedata.com/states/ar) |
| **Arizona (AZ)** | 25 | 0 | `2026-12-18` | [Live AZ Dataset →](https://warnpulsedata.com/states/az) |
| **California (CA)** | 198 | 8,542 | `2026-12-16` | [Live CA Dataset →](https://warnpulsedata.com/states/ca) |
| **Colorado (CO)** | 54 | 5,840 | `2026-12-08` | [Live CO Dataset →](https://warnpulsedata.com/states/co) |
| **Connecticut (CT)** | 22 | 2,712 | `2026-12-07` | [Live CT Dataset →](https://warnpulsedata.com/states/ct) |
| **District of Columbia (DC)** | 7 | 628 | `2026-11-10` | [Live DC Dataset →](https://warnpulsedata.com/states/dc) |
| **Delaware (DE)** | 25 | 0 | `2026-11-12` | [Live DE Dataset →](https://warnpulsedata.com/states/de) |
| **Florida (FL)** | 77 | 4,597 | `2026-12-21` | [Live FL Dataset →](https://warnpulsedata.com/states/fl) |
| **Georgia (GA)** | 80 | 11,510 | `2026-12-16` | [Live GA Dataset →](https://warnpulsedata.com/states/ga) |
| **Hawaii (HI)** | 19 | 0 | `2026-12-08` | [Live HI Dataset →](https://warnpulsedata.com/states/hi) |
| **Iowa (IA)** | 75 | 2,657 | `2026-12-03` | [Live IA Dataset →](https://warnpulsedata.com/states/ia) |
| **Idaho (ID)** | 25 | 0 | `2026-12-21` | [Live ID Dataset →](https://warnpulsedata.com/states/id) |
| **Illinois (IL)** | 9 | 431 | `2026-11-12` | [Live IL Dataset →](https://warnpulsedata.com/states/il) |
| **Indiana (IN)** | 80 | 10,563 | `2026-11-12` | [Live IN Dataset →](https://warnpulsedata.com/states/in) |
| **Kansas (KS)** | 24 | 0 | `2026-12-01` | [Live KS Dataset →](https://warnpulsedata.com/states/ks) |
| **Kentucky (KY)** | 44 | 5,418 | `2026-12-18` | [Live KY Dataset →](https://warnpulsedata.com/states/ky) |
| **Louisiana (LA)** | 21 | 2,524 | `2026-11-10` | [Live LA Dataset →](https://warnpulsedata.com/states/la) |
| **Massachusetts (MA)** | 80 | 8,100 | `2026-12-16` | [Live MA Dataset →](https://warnpulsedata.com/states/ma) |
| **Maryland (MD)** | 79 | 6,594 | `2026-12-21` | [Live MD Dataset →](https://warnpulsedata.com/states/md) |
| **Maine (ME)** | 25 | 0 | `2026-09-09` | [Live ME Dataset →](https://warnpulsedata.com/states/me) |
| **Michigan (MI)** | 45 | 7,180 | `2026-12-16` | [Live MI Dataset →](https://warnpulsedata.com/states/mi) |
| **Minnesota (MN)** | 72 | 8,177 | `2026-06-15` | [Live MN Dataset →](https://warnpulsedata.com/states/mn) |
| **Missouri (MO)** | 80 | 7,778 | `2026-12-08` | [Live MO Dataset →](https://warnpulsedata.com/states/mo) |
| **Mississippi (MS)** | 74 | 7,867 | `2026-07-21` | [Live MS Dataset →](https://warnpulsedata.com/states/ms) |
| **Montana (MT)** | 45 | 4,127 | `2026-11-05` | [Live MT Dataset →](https://warnpulsedata.com/states/mt) |
| **North Carolina (NC)** | 73 | 7,866 | `2026-12-22` | [Live NC Dataset →](https://warnpulsedata.com/states/nc) |
| **North Dakota (ND)** | 54 | 6,123 | `2026-01-15` | [Live ND Dataset →](https://warnpulsedata.com/states/nd) |
| **Nebraska (NE)** | 50 | 11,917 | `2026-12-04` | [Live NE Dataset →](https://warnpulsedata.com/states/ne) |
| **New Hampshire (NH)** | 80 | 23,534 | `2026-12-08` | [Live NH Dataset →](https://warnpulsedata.com/states/nh) |
| **New Jersey (NJ)** | 79 | 9,969 | `2026-12-01` | [Live NJ Dataset →](https://warnpulsedata.com/states/nj) |
| **New Mexico (NM)** | 9 | 1,640 | `2026-10-30` | [Live NM Dataset →](https://warnpulsedata.com/states/nm) |
| **Nevada (NV)** | 80 | 15,778 | `2026-06-29` | [Live NV Dataset →](https://warnpulsedata.com/states/nv) |
| **New York (NY)** | 67 | 0 | `2025-03-31` | [Live NY Dataset →](https://warnpulsedata.com/states/ny) |
| **Ohio (OH)** | 80 | 9,486 | `2026-12-21` | [Live OH Dataset →](https://warnpulsedata.com/states/oh) |
| **Oklahoma (OK)** | 73 | 0 | `2026-12-01` | [Live OK Dataset →](https://warnpulsedata.com/states/ok) |
| **Oregon (OR)** | 20 | 1,916 | `2026-12-08` | [Live OR Dataset →](https://warnpulsedata.com/states/or) |
| **Pennsylvania (PA)** | 80 | 11,194 | `2026-12-17` | [Live PA Dataset →](https://warnpulsedata.com/states/pa) |
| **Rhode Island (RI)** | 30 | 5,488 | `2026-10-29` | [Live RI Dataset →](https://warnpulsedata.com/states/ri) |
| **South Carolina (SC)** | 41 | 4,788 | `2026-12-09` | [Live SC Dataset →](https://warnpulsedata.com/states/sc) |
| **South Dakota (SD)** | 80 | 9,246 | `2026-08-10` | [Live SD Dataset →](https://warnpulsedata.com/states/sd) |
| **Tennessee (TN)** | 77 | 14,121 | `2025-01-01` | [Live TN Dataset →](https://warnpulsedata.com/states/tn) |
| **Texas (TX)** | 80 | 11,980 | `2026-12-08` | [Live TX Dataset →](https://warnpulsedata.com/states/tx) |
| **Utah (UT)** | 80 | 10,615 | `2026-10-30` | [Live UT Dataset →](https://warnpulsedata.com/states/ut) |
| **Virginia (VA)** | 80 | 9,537 | `2026-12-15` | [Live VA Dataset →](https://warnpulsedata.com/states/va) |
| **Vermont (VT)** | 25 | 0 | `2026-10-20` | [Live VT Dataset →](https://warnpulsedata.com/states/vt) |
| **Washington (WA)** | 15 | 2,527 | `2026-12-18` | [Live WA Dataset →](https://warnpulsedata.com/states/wa) |
| **Wisconsin (WI)** | 79 | 5,580 | `2026-12-21` | [Live WI Dataset →](https://warnpulsedata.com/states/wi) |
| **West Virginia (WV)** | 64 | 0 | `2026-12-15` | [Live WV Dataset →](https://warnpulsedata.com/states/wv) |
| **Wyoming (WY)** | 80 | 1,704 | `2026-12-15` | [Live WY Dataset →](https://warnpulsedata.com/states/wy) |

## Free Evaluation Sample, ChatGPT Action & REST API

- **Daily Sample CSV (2 newest rows/state):** [`data/warnpulse-sample.csv`](./data/warnpulse-sample.csv) (or live at `https://warnpulsedata.com/api/v1/sample.csv`)
- **ChatGPT Custom GPT Action Spec (No-Auth Preview):** [`chatgpt-openapi.json`](./chatgpt-openapi.json) (or import `https://warnpulsedata.com/chatgpt-openapi.json` directly in ChatGPT GPT Builder)
- **Full REST API OpenAPI 3.1 Specification:** [`openapi.json`](./openapi.json) (or live at `https://warnpulsedata.com/openapi.json`)
- **AI / Search Discovery Index:** `https://warnpulsedata.com/llms.txt`
- **Sector Feeds:**
  - [Manufacturing & Industrial WARN Filings](https://warnpulsedata.com/industries/manufacturing)
  - [Healthcare & Clinical WARN Filings](https://warnpulsedata.com/industries/healthcare-social)
  - [Logistics & Warehouse Closures](https://warnpulsedata.com/industries/logistics-warehousing)
  - [Permanent Plant & Facility Closures](https://warnpulsedata.com/industries/plant-closures)

```bash
curl -s -H "x-api-key: wp_live_YOUR_KEY" \
  "https://warnpulsedata.com/api/v1/filings?state=TX,NC,IN,WI,AZ&min_employees=50"
```
