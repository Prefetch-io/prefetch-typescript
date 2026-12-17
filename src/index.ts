import type * as Types from "./types.js";
export type * from "./types.js";

export class PrefetchError extends Error {
  constructor(public readonly status: number, public readonly body: Partial<Types.ErrorResponse>) {
    super(body.error || `Unexpected Prefetch response (HTTP ${status})`);
    this.name = "PrefetchError";
  }
}

function segment(value: string) {
  if (!value || [".", ".."].includes(value) || /[/\\]/.test(value)) {
    throw new TypeError("Invalid path segment");
  }
  return encodeURIComponent(value);
}

export interface ClientOptions {
  apiKey?: string;
  baseUrl?: string;
  timeoutMs?: number;
}

export class Prefetch {
  readonly #key: string;
  readonly #base: string;
  readonly #timeout: number;

  constructor(options: ClientOptions = {}) {
    this.#key = (options.apiKey ?? process.env.PREFETCH_API_KEY ?? "").trim();
    if (!this.#key) throw new Error("Missing PREFETCH_API_KEY");
    this.#base = (options.baseUrl ?? "https://api.prefetch.io").replace(/\/+$/, "");
    this.#timeout = options.timeoutMs ?? 120_000;
  }

  private async request<T>(method: string, path: string, params?: object): Promise<T> {
    const url = new URL(this.#base + path);
    const headers: Record<string, string> = { "X-API-Key": this.#key };
    let body: string | undefined;
    if (method === "GET") {
      for (const [k, v] of Object.entries(params ?? {})) {
        if (v != null) url.searchParams.set(k, String(v));
      }
    } else if (params) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(params);
    }
    const response = await fetch(url, {
      method, headers, body, redirect: "manual", signal: AbortSignal.timeout(this.#timeout),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || typeof data !== "object" || Array.isArray(data) || data.success === false) {
      throw new PrefetchError(response.status, data ?? {});
    }
    return data as T;
  }

  openBrowser(params: Types.OpenBrowserParams): Promise<Types.openBrowserResponse> {
    return this.request("POST", `/browser`, params);
  }

  listBrowsers(): Promise<Types.listBrowsersResponse> {
    return this.request("GET", `/browser`);
  }

  getBrowser(id: string): Promise<Types.getBrowserResponse> {
    return this.request("GET", `/browser/${segment(id)}`);
  }

  closeBrowser(id: string): Promise<Types.closeBrowserResponse> {
    return this.request("DELETE", `/browser/${segment(id)}`);
  }

  browserActions(id: string, params: Types.BrowserActionsParams): Promise<Types.browserActionsResponse> {
    return this.request("POST", `/browser/${segment(id)}/actions`, params);
  }

  brand(params: Types.BrandParams = {}): Promise<Types.BrandResponse> {
    return this.request("GET", `/brand`, params);
  }

  enrich(params: Types.EnrichParams = {}): Promise<Types.EnrichResponse> {
    return this.request("GET", `/enrich`, params);
  }

  classify(params: Types.ClassifyParams = {}): Promise<Types.ClassifyResponse> {
    return this.request("GET", `/classify`, params);
  }

  company(params: Types.CompanyParams = {}): Promise<Types.CompanyResponse> {
    return this.request("GET", `/company`, params);
  }

  screenshot(params: Types.ScreenshotParams = {}): Promise<Types.ScreenshotResponse> {
    return this.request("GET", `/screenshot`, params);
  }

  styleguide(params: Types.StyleguideParams = {}): Promise<Types.StyleguideResponse> {
    return this.request("GET", `/styleguide`, params);
  }

  resolve(params: Types.ResolveParams): Promise<Types.ResolveResponse> {
    return this.request("GET", `/resolve`, params);
  }

  transaction(params: Types.TransactionParams): Promise<Types.TransactionResponse> {
    return this.request("POST", `/transaction`, params);
  }

  scrape(params: Types.ScrapeParams): Promise<Types.ScrapeResponse> {
    return this.request("POST", `/scrape`, params);
  }

  googleSearch(params: Types.GoogleSearchParams): Promise<Types.GoogleSearchResponse> {
    return this.request("POST", `/scrape/google/search`, params);
  }

  amazonSearch(params: Types.AmazonSearchParams): Promise<Types.AmazonSearchResponse> {
    return this.request("POST", `/scrape/amazon/search`, params);
  }

  amazonProduct(params: Types.AmazonProductParams): Promise<Types.AmazonProductResponse> {
    return this.request("POST", `/scrape/amazon/product`, params);
  }

  map(params: Types.MapParams = {}): Promise<Types.MapResponse> {
    return this.request("GET", `/map`, params);
  }

  search(params: Types.SearchParams): Promise<Types.SearchResponse> {
    return this.request("POST", `/search`, params);
  }

  answers(params: Types.AnswersParams): Promise<Types.AnswersResponse> {
    return this.request("POST", `/answers`, params);
  }

  crawl(params: Types.CrawlParams): Promise<Types.CrawlSubmitResponse> {
    return this.request("POST", `/crawl`, params);
  }

  crawlStatus(id: string, params: Types.CrawlStatusParams = {}): Promise<Types.CrawlStatusResponse> {
    return this.request("GET", `/crawl/${segment(id)}`, params);
  }

  cancelCrawl(id: string): Promise<Types.CrawlStatusResponse> {
    return this.request("DELETE", `/crawl/${segment(id)}`);
  }

  crawlErrors(id: string, params: Types.CrawlErrorsParams = {}): Promise<Types.CrawlErrorsResponse> {
    return this.request("GET", `/crawl/${segment(id)}/errors`, params);
  }

  batch(endpoint: Types.BatchEndpoint, params: Types.BatchParams): Promise<Types.BatchSubmitResponse> {
    return this.request("POST", `/batch/${segment(endpoint)}`, params);
  }

  batchStatus(endpoint: Types.BatchEndpoint, id: string, params: Types.BatchStatusParams = {}): Promise<Types.BatchStatusResponse> {
    return this.request("GET", `/batch/${segment(endpoint)}/${segment(id)}`, params);
  }

  cancelBatch(endpoint: Types.BatchEndpoint, id: string): Promise<Types.CrawlStatusResponse> {
    return this.request("DELETE", `/batch/${segment(endpoint)}/${segment(id)}`);
  }

  batchErrors(endpoint: Types.BatchEndpoint, id: string, params: Types.BatchErrorsParams = {}): Promise<Types.CrawlErrorsResponse> {
    return this.request("GET", `/batch/${segment(endpoint)}/${segment(id)}/errors`, params);
  }

  createMonitor(params: Types.CreateMonitorParams): Promise<Types.MonitorResponse> {
    return this.request("POST", `/monitor`, params);
  }

  listMonitors(params: Types.ListMonitorsParams = {}): Promise<Types.MonitorListResponse> {
    return this.request("GET", `/monitor`, params);
  }

  previewMonitor(params: Types.PreviewMonitorParams): Promise<Types.MonitorPreviewResponse> {
    return this.request("POST", `/monitor/preview`, params);
  }

  getMonitor(id: string): Promise<Types.MonitorResponse> {
    return this.request("GET", `/monitor/${segment(id)}`);
  }

  updateMonitor(id: string, params: Types.UpdateMonitorParams): Promise<Types.MonitorResponse> {
    return this.request("PATCH", `/monitor/${segment(id)}`, params);
  }

  deleteMonitor(id: string): Promise<Types.MonitorDeleteResponse> {
    return this.request("DELETE", `/monitor/${segment(id)}`);
  }

  runMonitor(id: string): Promise<Types.MonitorCheckResponse> {
    return this.request("POST", `/monitor/${segment(id)}/run`);
  }

  monitorChecks(id: string, params: Types.MonitorChecksParams = {}): Promise<Types.MonitorCheckListResponse> {
    return this.request("GET", `/monitor/${segment(id)}/checks`, params);
  }

  monitorCheck(id: string, checkId: string, params: Types.MonitorCheckParams = {}): Promise<Types.MonitorCheckDetailResponse> {
    return this.request("GET", `/monitor/${segment(id)}/checks/${segment(checkId)}`, params);
  }

  logoToken(): Promise<Types.LogoTokenResponse> {
    return this.request("GET", `/logo/token`);
  }

  rotateLogoToken(): Promise<Types.LogoTokenResponse> {
    return this.request("POST", `/logo/token/rotate`);
  }
}
