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

Updated automatically on **2026-12-30** by **[WarnPulse](https://warnpulsedata.com)** — tracking **147,026 verified WARN filings** covering **13,909,676 impacted workers** across **all 51 US jurisdictions (50 States + DC)** (`1988–present`).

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
| **Alaska (AK)** | 145 | 9,941 | `2026-07-06` | [Live AK Dataset →](https://warnpulsedata.com/states/ak) |
| **Alabama (AL)** | 1,565 | 194,369 | `2026-12-08` | [Live AL Dataset →](https://warnpulsedata.com/states/al) |
| **Arkansas (AR)** | 443 | 16,311 | `2026-09-03` | [Live AR Dataset →](https://warnpulsedata.com/states/ar) |
| **Arizona (AZ)** | 1,555 | 153,659 | `2026-12-18` | [Live AZ Dataset →](https://warnpulsedata.com/states/az) |
| **California (CA)** | 31,147 | 2,500,341 | `2026-12-22` | [Live CA Dataset →](https://warnpulsedata.com/states/ca) |
| **Colorado (CO)** | 1,339 | 104,650 | `2026-12-08` | [Live CO Dataset →](https://warnpulsedata.com/states/co) |
| **Connecticut (CT)** | 2,411 | 178,071 | `2026-12-07` | [Live CT Dataset →](https://warnpulsedata.com/states/ct) |
| **District of Columbia (DC)** | 346 | 43,316 | `2026-11-10` | [Live DC Dataset →](https://warnpulsedata.com/states/dc) |
| **Delaware (DE)** | 127 | 16,614 | `2026-11-12` | [Live DE Dataset →](https://warnpulsedata.com/states/de) |
| **Florida (FL)** | 6,384 | 703,197 | `2026-12-21` | [Live FL Dataset →](https://warnpulsedata.com/states/fl) |
| **Georgia (GA)** | 6,420 | 787,875 | `2026-12-17` | [Live GA Dataset →](https://warnpulsedata.com/states/ga) |
| **Hawaii (HI)** | 643 | 99,871 | `2026-12-08` | [Live HI Dataset →](https://warnpulsedata.com/states/hi) |
| **Iowa (IA)** | 1,697 | 93,938 | `2026-12-03` | [Live IA Dataset →](https://warnpulsedata.com/states/ia) |
| **Idaho (ID)** | 406 | 51,246 | `2026-12-29` | [Live ID Dataset →](https://warnpulsedata.com/states/id) |
| **Illinois (IL)** | 9,845 | 1,464,123 | `2026-12-16` | [Live IL Dataset →](https://warnpulsedata.com/states/il) |
| **Indiana (IN)** | 2,258 | 265,472 | `2026-11-12` | [Live IN Dataset →](https://warnpulsedata.com/states/in) |
| **Kansas (KS)** | 2,430 | 185,619 | `2026-12-01` | [Live KS Dataset →](https://warnpulsedata.com/states/ks) |
| **Kentucky (KY)** | 2,317 | 295,261 | `2026-12-18` | [Live KY Dataset →](https://warnpulsedata.com/states/ky) |
| **Louisiana (LA)** | 838 | 102,100 | `2026-11-10` | [Live LA Dataset →](https://warnpulsedata.com/states/la) |
| **Massachusetts (MA)** | 1,369 | 76,821 | `2026-12-16` | [Live MA Dataset →](https://warnpulsedata.com/states/ma) |
| **Maryland (MD)** | 2,162 | 192,084 | `2026-12-21` | [Live MD Dataset →](https://warnpulsedata.com/states/md) |
| **Maine (ME)** | 884 | 17,681 | `2026-10-12` | [Live ME Dataset →](https://warnpulsedata.com/states/me) |
| **Michigan (MI)** | 4,017 | 438,948 | `2026-12-17` | [Live MI Dataset →](https://warnpulsedata.com/states/mi) |
| **Minnesota (MN)** | 2,016 | 191,141 | `2026-12-01` | [Live MN Dataset →](https://warnpulsedata.com/states/mn) |
| **Missouri (MO)** | 1,855 | 194,612 | `2026-12-08` | [Live MO Dataset →](https://warnpulsedata.com/states/mo) |
| **Mississippi (MS)** | 1,411 | 103,158 | `2026-07-21` | [Live MS Dataset →](https://warnpulsedata.com/states/ms) |
| **Montana (MT)** | 133 | 4,723 | `2026-11-05` | [Live MT Dataset →](https://warnpulsedata.com/states/mt) |
| **North Carolina (NC)** | 3,142 | 171,142 | `2026-12-22` | [Live NC Dataset →](https://warnpulsedata.com/states/nc) |
| **North Dakota (ND)** | 91 | 8,374 | `2026-01-15` | [Live ND Dataset →](https://warnpulsedata.com/states/nd) |
| **Nebraska (NE)** | 1,539 | 62,327 | `2026-12-04` | [Live NE Dataset →](https://warnpulsedata.com/states/ne) |
| **New Hampshire (NH)** | 231 | 28,296 | `2026-12-22` | [Live NH Dataset →](https://warnpulsedata.com/states/nh) |
| **New Jersey (NJ)** | 3,239 | 410,508 | `2026-12-25` | [Live NJ Dataset →](https://warnpulsedata.com/states/nj) |
| **New Mexico (NM)** | 205 | 18,134 | `2026-10-30` | [Live NM Dataset →](https://warnpulsedata.com/states/nm) |
| **Nevada (NV)** | 799 | 195,378 | `2026-10-29` | [Live NV Dataset →](https://warnpulsedata.com/states/nv) |
| **New York (NY)** | 11,994 | 918,795 | `2026-12-03` | [Live NY Dataset →](https://warnpulsedata.com/states/ny) |
| **Ohio (OH)** | 4,715 | 546,086 | `2026-12-24` | [Live OH Dataset →](https://warnpulsedata.com/states/oh) |
| **Oklahoma (OK)** | 1,120 | 82,060 | `2026-12-01` | [Live OK Dataset →](https://warnpulsedata.com/states/ok) |
| **Oregon (OR)** | 2,500 | 241,760 | `2026-12-08` | [Live OR Dataset →](https://warnpulsedata.com/states/or) |
| **Pennsylvania (PA)** | 6,473 | 579,424 | `2026-12-20` | [Live PA Dataset →](https://warnpulsedata.com/states/pa) |
| **Rhode Island (RI)** | 378 | 40,140 | `2026-10-29` | [Live RI Dataset →](https://warnpulsedata.com/states/ri) |
| **South Carolina (SC)** | 2,033 | 153,523 | `2026-12-14` | [Live SC Dataset →](https://warnpulsedata.com/states/sc) |
| **South Dakota (SD)** | 176 | 17,478 | `2026-08-10` | [Live SD Dataset →](https://warnpulsedata.com/states/sd) |
| **Tennessee (TN)** | 2,334 | 172,334 | `2026-12-18` | [Live TN Dataset →](https://warnpulsedata.com/states/tn) |
| **Texas (TX)** | 9,027 | 761,297 | `2026-12-28` | [Live TX Dataset →](https://warnpulsedata.com/states/tx) |
| **Utah (UT)** | 415 | 40,579 | `2026-10-30` | [Live UT Dataset →](https://warnpulsedata.com/states/ut) |
| **Virginia (VA)** | 2,474 | 240,688 | `2026-12-28` | [Live VA Dataset →](https://warnpulsedata.com/states/va) |
| **Vermont (VT)** | 436 | 13,726 | `2026-10-20` | [Live VT Dataset →](https://warnpulsedata.com/states/vt) |
| **Washington (WA)** | 2,257 | 292,070 | `2026-12-20` | [Live WA Dataset →](https://warnpulsedata.com/states/wa) |
| **Wisconsin (WI)** | 4,388 | 347,588 | `2026-12-21` | [Live WI Dataset →](https://warnpulsedata.com/states/wi) |
| **West Virginia (WV)** | 772 | 77,881 | `2026-12-15` | [Live WV Dataset →](https://warnpulsedata.com/states/wv) |
| **Wyoming (WY)** | 125 | 4,946 | `2026-12-15` | [Live WY Dataset →](https://warnpulsedata.com/states/wy) |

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
  "https://warnpulsedata.com/api/v1/filings?state=TX,NC,IN,WI,AZ&since=1990-01-01&min_employees=50"
```

## Multi-Decade Historical Archive (1988–Present) & Open-Data Attribution

- **Live 51-Jurisdiction Ingestion:** Direct daily / 6-hour agency scraping across all 50 US states and DC (including federal U.S. Dept. of Labor MSHA, U.S. SEC Form 8-K Item 2.05, NH RSA 275-F / DOJ, and AR JobLink fusion for `AR`, `NH`, and `WY`).
- **Historical Academic & Archival Backfills (1988–Present):** Deduplicated and stitched with [Stanford University Big Local News (`warn-github-flow` / `warn-transformer` / `bln-data-public`)](https://github.com/biglocalnews/warn-github-flow) (Apache License 2.0), [WARN Index (`warn-index/us-warn-layoffs`)](https://huggingface.co/datasets/warn-index/us-warn-layoffs) ([warnindex.com](https://warnindex.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), [WARN Feed (`APVentureEngine/warn-act-notices`)](https://github.com/APVentureEngine/warn-act-notices) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), and [Kadoa Open US Layoffs Tracker (`kadoa-org/layoffs-tracker`)](https://github.com/kadoa-org/layoffs-tracker) (MIT License).
