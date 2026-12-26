#!/usr/bin/env node
import readline from 'node:readline';

const BASE_URL = String(process.env.WARNPULSE_BASE_URL || 'https://warnpulsedata.com').replace(/\/+$/, '');
const API_KEY = String(process.env.WARNPULSE_API_KEY || '').trim();

const MCP_TOOLS = [
  {
    name: 'search_company_warn_notices',
    description:
      'Check if an employer name, company domain, or city has filed official US state WARN Act mass layoff or permanent plant closure notices across all 50 states + DC.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Company name, domain, or city (e.g. "Boeing", "Foxconn", "Wyandot", "boeing.com")',
        },
        state: {
          type: 'string',
          description: 'Optional 2-letter US state filter (e.g. "WA", "NC", "OH", "CA", or "ALL")',
        },
        min_employees: {
          type: 'number',
          description: 'Optional minimum impacted worker threshold (default 0)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'list_recent_state_warn_filings',
    description:
      'List the newest verified US WARN Act mass layoff and permanent facility closure filings filtered by state(s), minimum worker headcount, and ISO notice date.',
    inputSchema: {
      type: 'object',
      properties: {
        state: {
          type: 'string',
          description: 'Comma-separated 2-letter US state codes (e.g. "TX,NC,OH,WA") or "ALL"',
        },
        min_employees: {
          type: 'number',
          description: 'Optional minimum impacted worker count (e.g. 50 or 100)',
        },
        since: {
          type: 'string',
          description: 'Optional ISO date floor YYYY-MM-DD',
        },
      },
    },
  },
  {
    name: 'get_us_warn_coverage_summary',
    description:
      'Get aggregate WARN Act filing counts and reported workers impacted per state across all 51 US jurisdictions (50 States + DC).',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

async function handleJsonRpcLine(line) {
  const trimmed = String(line || '').trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      }) + '\n'
    );
    return;
  }

  const { id, method } = msg;

  // Handle MCP lifecycle & introspection locally so offline/container checks succeed with zero latency
  if (method === 'notifications/initialized' || String(method || '').startsWith('notifications/')) {
    return;
  }

  if (method === 'ping') {
    if (id !== undefined) {
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result: {} }) + '\n');
    }
    return;
  }

  if (method === 'initialize') {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: id ?? null,
        result: {
          protocolVersion: msg?.params?.protocolVersion || '2025-03-26',
          capabilities: { tools: { listChanged: false } },
          serverInfo: {
            name: 'warnpulse-mcp',
            version: '1.4.0',
          },
          instructions: `WarnPulse provides live normalized US WARN Act mass layoff and permanent plant closure filings across all 50 states + DC. Free preview returns up to 5 matching rows; set WARNPULSE_API_KEY (provisioned at ${BASE_URL}/#pricing) for full multi-state exports.`,
        },
      }) + '\n'
    );
    return;
  }

  if (method === 'tools/list') {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: id ?? null,
        result: { tools: MCP_TOOLS },
      }) + '\n'
    );
    return;
  }

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'warnpulse-mcp-stdio/1.4.0',
  };
  if (API_KEY) {
    headers['x-api-key'] = API_KEY;
  }

  try {
    const res = await fetch(`${BASE_URL}/api/mcp`, {
      method: 'POST',
      headers,
      body: JSON.stringify(msg),
      signal: AbortSignal.timeout(15000),
    });
    if (res.status === 202 || id === undefined) {
      return;
    }
    const payload = await res.json();
    process.stdout.write(JSON.stringify(payload) + '\n');
  } catch (err) {
    if (id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: id ?? null,
          error: {
            code: -32603,
            message: `WarnPulse upstream unreachable: ${err?.message || 'network error'}`,
          },
        }) + '\n'
      );
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  handleJsonRpcLine(line);
});
