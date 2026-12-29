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

Updated automatically on **2026-12-29** by **[WarnPulse](https://warnpulsedata.com)** — tracking **85,021 verified WARN filings** covering **9,182,544 impacted workers** across **all 51 US jurisdictions (50 States + DC)**.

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
| **Alabama (AL)** | 1,071 | 183,228 | `2026-12-08` | [Live AL Dataset →](https://warnpulsedata.com/states/al) |
| **Arkansas (AR)** | 3 | 0 | `2019-06-04` | [Live AR Dataset →](https://warnpulsedata.com/states/ar) |
| **Arizona (AZ)** | 986 | 112,902 | `2026-12-18` | [Live AZ Dataset →](https://warnpulsedata.com/states/az) |
| **California (CA)** | 18,263 | 1,500,218 | `2026-12-16` | [Live CA Dataset →](https://warnpulsedata.com/states/ca) |
| **Colorado (CO)** | 933 | 94,023 | `2026-12-08` | [Live CO Dataset →](https://warnpulsedata.com/states/co) |
| **Connecticut (CT)** | 1,061 | 96,913 | `2026-12-07` | [Live CT Dataset →](https://warnpulsedata.com/states/ct) |
| **District of Columbia (DC)** | 179 | 29,303 | `2026-11-10` | [Live DC Dataset →](https://warnpulsedata.com/states/dc) |
| **Delaware (DE)** | 108 | 16,266 | `2026-11-12` | [Live DE Dataset →](https://warnpulsedata.com/states/de) |
| **Florida (FL)** | 3,115 | 337,479 | `2026-12-21` | [Live FL Dataset →](https://warnpulsedata.com/states/fl) |
| **Georgia (GA)** | 4,949 | 641,140 | `2026-12-16` | [Live GA Dataset →](https://warnpulsedata.com/states/ga) |
| **Hawaii (HI)** | 518 | 716 | `2026-12-08` | [Live HI Dataset →](https://warnpulsedata.com/states/hi) |
| **Iowa (IA)** | 1,025 | 61,187 | `2026-12-03` | [Live IA Dataset →](https://warnpulsedata.com/states/ia) |
| **Idaho (ID)** | 245 | 24,719 | `2026-12-21` | [Live ID Dataset →](https://warnpulsedata.com/states/id) |
| **Illinois (IL)** | 6,772 | 945,452 | `2026-12-16` | [Live IL Dataset →](https://warnpulsedata.com/states/il) |
| **Indiana (IN)** | 1,117 | 167,967 | `2026-11-12` | [Live IN Dataset →](https://warnpulsedata.com/states/in) |
| **Kansas (KS)** | 2,208 | 177,179 | `2026-12-01` | [Live KS Dataset →](https://warnpulsedata.com/states/ks) |
| **Kentucky (KY)** | 1,607 | 262,784 | `2026-12-18` | [Live KY Dataset →](https://warnpulsedata.com/states/ky) |
| **Louisiana (LA)** | 656 | 91,491 | `2026-11-10` | [Live LA Dataset →](https://warnpulsedata.com/states/la) |
| **Massachusetts (MA)** | 428 | 38,711 | `2026-12-16` | [Live MA Dataset →](https://warnpulsedata.com/states/ma) |
| **Maryland (MD)** | 1,462 | 123,108 | `2026-12-21` | [Live MD Dataset →](https://warnpulsedata.com/states/md) |
| **Maine (ME)** | 588 | 13,674 | `2026-10-12` | [Live ME Dataset →](https://warnpulsedata.com/states/me) |
| **Michigan (MI)** | 2,829 | 422,422 | `2026-12-16` | [Live MI Dataset →](https://warnpulsedata.com/states/mi) |
| **Minnesota (MN)** | 448 | 57,519 | `2026-06-15` | [Live MN Dataset →](https://warnpulsedata.com/states/mn) |
| **Missouri (MO)** | 585 | 85,250 | `2026-12-08` | [Live MO Dataset →](https://warnpulsedata.com/states/mo) |
| **Mississippi (MS)** | 217 | 21,924 | `2026-07-21` | [Live MS Dataset →](https://warnpulsedata.com/states/ms) |
| **Montana (MT)** | 46 | 4,205 | `2026-11-05` | [Live MT Dataset →](https://warnpulsedata.com/states/mt) |
| **North Carolina (NC)** | 1,104 | 120,793 | `2026-12-22` | [Live NC Dataset →](https://warnpulsedata.com/states/nc) |
| **North Dakota (ND)** | 57 | 6,191 | `2026-01-15` | [Live ND Dataset →](https://warnpulsedata.com/states/nd) |
| **Nebraska (NE)** | 1,011 | 47,400 | `2026-12-04` | [Live NE Dataset →](https://warnpulsedata.com/states/ne) |
| **New Hampshire (NH)** | 80 | 23,534 | `2026-12-08` | [Live NH Dataset →](https://warnpulsedata.com/states/nh) |
| **New Jersey (NJ)** | 2,490 | 393,565 | `2026-12-01` | [Live NJ Dataset →](https://warnpulsedata.com/states/nj) |
| **New Mexico (NM)** | 119 | 15,776 | `2026-10-30` | [Live NM Dataset →](https://warnpulsedata.com/states/nm) |
| **Nevada (NV)** | 613 | 182,692 | `2026-06-29` | [Live NV Dataset →](https://warnpulsedata.com/states/nv) |
| **New York (NY)** | 7,657 | 555,385 | `2026-12-03` | [Live NY Dataset →](https://warnpulsedata.com/states/ny) |
| **Ohio (OH)** | 1,324 | 181,890 | `2026-12-21` | [Live OH Dataset →](https://warnpulsedata.com/states/oh) |
| **Oklahoma (OK)** | 926 | 81,849 | `2026-12-01` | [Live OK Dataset →](https://warnpulsedata.com/states/ok) |
| **Oregon (OR)** | 1,399 | 189,999 | `2026-12-08` | [Live OR Dataset →](https://warnpulsedata.com/states/or) |
| **Pennsylvania (PA)** | 1,987 | 261,710 | `2026-12-20` | [Live PA Dataset →](https://warnpulsedata.com/states/pa) |
| **Rhode Island (RI)** | 233 | 37,616 | `2026-10-29` | [Live RI Dataset →](https://warnpulsedata.com/states/ri) |
| **South Carolina (SC)** | 682 | 89,556 | `2026-12-14` | [Live SC Dataset →](https://warnpulsedata.com/states/sc) |
| **South Dakota (SD)** | 80 | 9,246 | `2026-08-10` | [Live SD Dataset →](https://warnpulsedata.com/states/sd) |
| **Tennessee (TN)** | 1,191 | 142,333 | `2026-12-18` | [Live TN Dataset →](https://warnpulsedata.com/states/tn) |
| **Texas (TX)** | 7,463 | 708,070 | `2026-12-11` | [Live TX Dataset →](https://warnpulsedata.com/states/tx) |
| **Utah (UT)** | 283 | 36,878 | `2026-10-30` | [Live UT Dataset →](https://warnpulsedata.com/states/ut) |
| **Virginia (VA)** | 1,749 | 204,067 | `2026-12-15` | [Live VA Dataset →](https://warnpulsedata.com/states/va) |
| **Vermont (VT)** | 346 | 13,726 | `2026-10-20` | [Live VT Dataset →](https://warnpulsedata.com/states/vt) |
| **Washington (WA)** | 1,562 | 254,276 | `2026-12-20` | [Live WA Dataset →](https://warnpulsedata.com/states/wa) |
| **Wisconsin (WI)** | 1,015 | 101,914 | `2026-12-21` | [Live WI Dataset →](https://warnpulsedata.com/states/wi) |
| **West Virginia (WV)** | 85 | 2,985 | `2026-12-15` | [Live WV Dataset →](https://warnpulsedata.com/states/wv) |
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
  "https://warnpulsedata.com/api/v1/filings?state=TX,NC,IN,WI,AZ&since=1990-01-01&min_employees=50"
```

## Multi-Decade Historical Archive (1988–Present) & Open-Data Attribution

- **Live 51-Jurisdiction Ingestion:** Direct daily / 6-hour agency scraping across all 50 US states and DC (including federal DOL MSHA and SEC Form 8-K Item 2.05 fusion for `NH` and `WY`).
- **Historical Academic & Archival Backfills (1988–Present):** Deduplicated and stitched with [Stanford University Big Local News (`warn-github-flow` / `warn-transformer` / `bln-data-public`)](https://github.com/biglocalnews/warn-github-flow) (Apache License 2.0) and [WARN Feed (`APVentureEngine/warn-act-notices`)](https://github.com/APVentureEngine/warn-act-notices) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
