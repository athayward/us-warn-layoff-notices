/**
 * WarnPulse Official JavaScript SDK & Remote MCP Client
 * Queries live verified US WARN Act layoff & plant closure filings across all 50 states + DC.
 */
export class WarnPulseClient {
  constructor({ apiKey = process.env.WARNPULSE_API_KEY || '', baseUrl = 'https://warnpulsedata.com' } = {}) {
    this.apiKey = String(apiKey || '').trim();
    this.baseUrl = String(baseUrl || 'https://warnpulsedata.com').replace(/\/+$/, '');
    this._rpcId = 1;
  }

  _headers(extra = {}) {
    const headers = {
      Accept: 'application/json',
      'User-Agent': 'warnpulse-mcp/1.0.0',
      ...extra,
    };
    if (this.apiKey) {
      headers['x-api-key'] = this.apiKey;
    }
    return headers;
  }

  async rpc(method, params = {}) {
    const id = this._rpcId++;
    const res = await fetch(`${this.baseUrl}/api/mcp`, {
      method: 'POST',
      headers: this._headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
      signal: AbortSignal.timeout(15000),
    });
    if (res.status === 202) return null;
    if (!res.ok) {
      throw new Error(`WarnPulse MCP HTTP ${res.status}`);
    }
    return res.json();
  }

  async callTool(name, args = {}) {
    const rpcRes = await this.rpc('tools/call', { name, arguments: args });
    if (rpcRes?.error) {
      throw new Error(rpcRes.error.message || 'MCP tool error');
    }
    const textBlock = rpcRes?.result?.content?.find((c) => c.type === 'text')?.text;
    if (!textBlock) return rpcRes?.result ?? null;
    try {
      return JSON.parse(textBlock);
    } catch {
      return textBlock;
    }
  }

  async searchCompany(query, { state = 'ALL', minEmployees = 0 } = {}) {
    return this.callTool('search_company_warn_notices', {
      query,
      state,
      min_employees: minEmployees,
    });
  }

  async listRecentFilings({ state = 'ALL', minEmployees = 0, since } = {}) {
    return this.callTool('list_recent_state_warn_filings', {
      state,
      min_employees: minEmployees,
      ...(since ? { since } : {}),
    });
  }

  async getCoverageSummary() {
    return this.callTool('get_us_warn_coverage_summary', {});
  }
}

export default WarnPulseClient;
