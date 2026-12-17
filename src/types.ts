// Request and response shapes from the Prefetch OpenAPI contract.
export type BatchEndpoint = "scrape" | "brand" | "enrich" | "company" | "classify" | "screenshot" | "styleguide";

export type OpenBrowserParams = {
  url: string;
  viewport?: {
    width: number;
    height: number;
  };
  actions?: Array<({
    type: "goto";
    url: string;
  }) | ({
    type: "click";
    selector: string;
  }) | ({
    type: "click_at";
    x: number;
    y: number;
  }) | ({
    type: "type";
    selector: string;
    text: string;
  }) | ({
    type: "insert_text";
    text: string;
  }) | ({
    type: "press";
    key: "Enter" | "Tab" | "Escape" | "Space" | "ArrowDown" | "ArrowUp" | "ArrowLeft" | "ArrowRight" | "PageDown" | "PageUp" | "Home" | "End" | "Backspace";
  }) | ({
    type: "select";
    selector: string;
    value: string;
  }) | ({
    type: "hover";
    selector: string;
  }) | ({
    type: "wait_for";
    selector: string;
  }) | ({
    type: "wait";
    ms: number;
  }) | ({
    type: "scroll";
    to: ("top" | "bottom") | (number);
  }) | ({
    type: "back";
  }) | ({
    type: "forward";
  }) | ({
    type: "reload";
  }) | ({
    type: "new_tab";
    url: string;
  }) | ({
    type: "switch_tab";
    tab: number;
  }) | ({
    type: "close_tab";
  })>;
  formats?: Array<"text" | "elements" | "html" | "screenshot">;
};

export type BrowserActionsParams = {
  actions?: Array<({
    type: "goto";
    url: string;
  }) | ({
    type: "click";
    selector: string;
  }) | ({
    type: "click_at";
    x: number;
    y: number;
  }) | ({
    type: "type";
    selector: string;
    text: string;
  }) | ({
    type: "insert_text";
    text: string;
  }) | ({
    type: "press";
    key: "Enter" | "Tab" | "Escape" | "Space" | "ArrowDown" | "ArrowUp" | "ArrowLeft" | "ArrowRight" | "PageDown" | "PageUp" | "Home" | "End" | "Backspace";
  }) | ({
    type: "select";
    selector: string;
    value: string;
  }) | ({
    type: "hover";
    selector: string;
  }) | ({
    type: "wait_for";
    selector: string;
  }) | ({
    type: "wait";
    ms: number;
  }) | ({
    type: "scroll";
    to: ("top" | "bottom") | (number);
  }) | ({
    type: "back";
  }) | ({
    type: "forward";
  }) | ({
    type: "reload";
  }) | ({
    type: "new_tab";
    url: string;
  }) | ({
    type: "switch_tab";
    tab: number;
  }) | ({
    type: "close_tab";
  })>;
  formats?: Array<"text" | "elements" | "html" | "screenshot">;
};

export type BrandParams = {
  url?: string;
  name?: string;
  context?: string;
  html?: string | boolean;
  css?: string | boolean;
  javascript?: string | boolean;
  screenshotColors?: string | number;
  screenshotWidth?: string | number;
  screenshotHeight?: string | number;
  screenshotFullPage?: string | boolean;
  screenshotFormat?: "jpeg" | "png" | "pdf";
  disableAdblocker?: string | boolean;
  filterAchromatic?: string | boolean;
  designTokens?: string | boolean;
  max_age?: string | number;
};

export type EnrichParams = {
  url?: string;
  name?: string;
  context?: string;
  html?: string | boolean;
  css?: string | boolean;
  javascript?: string | boolean;
  screenshotColors?: string | number;
  screenshotWidth?: string | number;
  screenshotHeight?: string | number;
  screenshotFullPage?: string | boolean;
  screenshotFormat?: "jpeg" | "png" | "pdf";
  disableAdblocker?: string | boolean;
  filterAchromatic?: string | boolean;
  designTokens?: string | boolean;
  max_age?: string | number;
};

export type ClassifyParams = {
  url?: string;
  name?: string;
  context?: string;
};

export type CompanyParams = {
  url?: string;
  name?: string;
  context?: string;
};

export type ScreenshotParams = {
  url?: string;
  name?: string;
  context?: string;
  width?: string | number;
  height?: string | number;
  format?: "jpeg" | "png" | "webp" | "pdf";
  full_page?: string | boolean;
  device?: "iphone_15" | "iphone_15_pro_max" | "iphone_se" | "pixel_7" | "galaxy_s8" | "ipad" | "ipad_mini" | "ipad_pro_11" | "galaxy_tab_s4" | "desktop_retina";
  dark_mode?: string | boolean;
  selector?: string;
  wait_for?: string | number;
  wait_for_selector?: string;
  block_ads?: string | boolean;
  quality?: string | number;
};

export type StyleguideParams = {
  url?: string;
  name?: string;
  context?: string;
  dark_mode?: string | boolean;
};

export type ResolveParams = {
  name: string;
  limit?: string | number;
  live?: string | boolean;
  min_confidence?: string | number;
  context?: string;
};

export type TransactionParams = TransactionBody;

export type ScrapeParams = ScrapeBody;

export type GoogleSearchParams = {
  query: string;
  country?: string;
  language?: string;
  page?: number;
  limit?: number;
};

export type AmazonSearchParams = {
  query: string;
  marketplace?: "com" | "co.uk" | "ca" | "de" | "fr" | "it" | "es" | "in" | "co.jp" | "com.au";
  page?: number;
  limit?: number;
};

export type AmazonProductParams = {
  asin: string;
  marketplace?: "com" | "co.uk" | "ca" | "de" | "fr" | "it" | "es" | "in" | "co.jp" | "com.au";
};

export type MapParams = {
  url?: string;
  name?: string;
  context?: string;
  limit?: string | number;
  search?: string;
  sitemap?: "include" | "skip" | "only";
  include_subdomains?: string | boolean;
  ignore_query_params?: string | boolean;
};

export type SearchParams = SearchBody;

export type AnswersParams = AnswersBody;

export type CrawlParams = {
  url?: string;
  name?: string;
  context?: string;
  limit?: number;
  max_depth?: number;
  include_paths?: Array<string>;
  exclude_paths?: Array<string>;
  allow_subdomains?: boolean;
  allow_external_links?: boolean;
  ignore_query_params?: boolean;
  respect_robots_txt?: boolean;
  use_sitemap?: boolean;
  delay_ms?: number;
  concurrency?: number;
  crawl_entire_domain?: boolean;
  webhook?: CrawlWebhook;
  scrape_options?: {
    formats?: Array<"markdown" | "summary" | "html" | "raw_html" | "links" | "images" | "json" | "screenshot">;
    only_main_content?: boolean;
    include_links?: boolean;
    include_images?: boolean;
    include_base64_images?: boolean;
    include_selectors?: Array<string>;
    exclude_selectors?: Array<string>;
    json_prompt?: string;
    json_schema?: Record<string, unknown | null>;
    summary_max_words?: number;
    screenshot_full_page?: boolean;
    screenshot_format?: "jpeg" | "png" | "webp";
    wait_for?: number;
    wait_for_selector?: string;
    headers?: Record<string, string>;
    mobile?: boolean;
    max_age?: number;
    store_in_cache?: boolean;
    check_prompt_injection?: boolean;
  };
};

export type CrawlStatusParams = {
  skip?: string | number;
  limit?: string | number;
};

export type CrawlErrorsParams = {
  skip?: string | number;
  limit?: string | number;
};

export type BatchParams = BatchBody | BatchScrapeBody;

export type BatchStatusParams = {
  skip?: string | number;
  limit?: string | number;
};

export type BatchErrorsParams = {
  skip?: string | number;
  limit?: string | number;
};

export type CreateMonitorParams = MonitorBody;

export type ListMonitorsParams = {
  limit?: string | number;
  offset?: string | number;
};

export type PreviewMonitorParams = MonitorPreviewBody;

export type UpdateMonitorParams = MonitorUpdateBody;

export type MonitorChecksParams = {
  limit?: string | number;
  offset?: string | number;
  status?: "queued" | "running" | "completed" | "failed" | "partial" | "skipped_overlap" | "skipped_no_credits";
};

export type MonitorCheckParams = {
  skip?: string | number;
  limit?: string | number;
  status?: "same" | "new" | "changed" | "removed" | "error";
};

export type ErrorResponse = {
  success?: false;
  error: string;
  error_code: "INVALID_REQUEST" | "PAYLOAD_TOO_LARGE" | "NOT_FOUND" | "CONFLICT" | "UNAUTHORIZED" | "FORBIDDEN" | "CREDITS_EXHAUSTED" | "RATE_LIMITED" | "CONCURRENCY_LIMITED" | "URL_BLOCKED" | "URL_NOT_PERMITTED" | "NAME_NOT_RESOLVED" | "DNS_RESOLUTION_FAILED" | "TARGET_BLOCKED" | "TARGET_CONNECTION_FAILED" | "TARGET_TIMEOUT" | "TARGET_SSL_ERROR" | "TARGET_SERVER_ERROR" | "TARGET_CLIENT_ERROR" | "TARGET_NOT_A_PAGE" | "NO_LINKS_FOUND" | "TARGET_UNLOADABLE" | "TARGET_ELEMENT_NOT_FOUND" | "RESEARCH_INCONCLUSIVE" | "TIMEOUT" | "SERVICE_BUSY" | "SERVICE_UNAVAILABLE" | "INTERNAL_ERROR";
  retryable: boolean;
  retryAfterSeconds?: number;
  limit?: number;
  meta?: Meta;
};

export type openBrowserResponse = {
  success: true;
  data: {
    id: string;
    created_at: string;
    expires_at: string;
    viewport: {
      width: number;
      height: number;
    };
    active_tab: number;
    tabs: Array<{
      tab: number;
      url: string;
    }>;
    url: string;
    title: string;
    text?: string;
    html?: string;
    elements?: Array<{
      tag: string;
      label: string;
      x: number;
      y: number;
    }>;
    screenshot?: string;
    truncated: Array<string>;
  };
  meta: Meta;
};

export type listBrowsersResponse = {
  success: true;
  data: {
    sessions: Array<{
      id: string;
      created_at: string;
      expires_at: string;
      viewport: {
        width: number;
        height: number;
      };
      active_tab: number;
      tabs: Array<{
        tab: number;
        url: string;
      }>;
      url: string;
    }>;
  };
  meta: Meta;
};

export type getBrowserResponse = {
  success: true;
  data: {
    id: string;
    created_at: string;
    expires_at: string;
    viewport: {
      width: number;
      height: number;
    };
    active_tab: number;
    tabs: Array<{
      tab: number;
      url: string;
    }>;
    url: string;
  };
  meta: Meta;
};

export type closeBrowserResponse = {
  success: true;
  data: {
    id: string;
    closed: boolean;
  };
  meta: Meta;
};

export type browserActionsResponse = {
  success: true;
  data: {
    id: string;
    created_at: string;
    expires_at: string;
    viewport: {
      width: number;
      height: number;
    };
    active_tab: number;
    tabs: Array<{
      tab: number;
      url: string;
    }>;
    url: string;
    title: string;
    text?: string;
    html?: string;
    elements?: Array<{
      tag: string;
      label: string;
      x: number;
      y: number;
    }>;
    screenshot?: string;
    truncated: Array<string>;
  };
  meta: Meta;
};

export type BrandResponse = {
  success: true;
  data: BrandData;
  meta: Meta;
};

export type EnrichResponse = {
  success: true;
  data: EnrichData;
  meta: Meta;
};

export type ClassifyResponse = {
  success: true;
  data: ClassifyData;
  meta: Meta;
};

export type CompanyResponse = {
  success: true;
  data: CompanyData;
  meta: Meta;
};

export type ScreenshotResponse = {
  success: true;
  data: ScreenshotData;
  meta: Meta;
};

export type StyleguideResponse = {
  success: true;
  data: StyleguideData;
  meta: Meta;
};

export type ResolveResponse = {
  success: true;
  data: ResolveData;
  meta: Meta;
};

export type TransactionResponse = {
  success: true;
  data: TransactionData;
  meta: Meta;
};

export type TransactionBody = {
  descriptor: string;
  country?: string;
  mcc?: string;
  include_brand?: boolean;
};

export type ScrapeResponse = {
  success: true;
  data: ScrapeData;
  meta: Meta;
};

export type ScrapeBody = {
  url?: string;
  name?: string;
  context?: string;
  formats?: Array<"markdown" | "summary" | "html" | "raw_html" | "links" | "images" | "json" | "screenshot">;
  only_main_content?: boolean;
  include_links?: boolean;
  include_images?: boolean;
  include_base64_images?: boolean;
  include_selectors?: Array<string>;
  exclude_selectors?: Array<string>;
  json_prompt?: string;
  json_schema?: Record<string, unknown | null>;
  summary_max_words?: number;
  screenshot_full_page?: boolean;
  screenshot_format?: "jpeg" | "png" | "webp";
  wait_for?: number;
  wait_for_selector?: string;
  headers?: Record<string, string>;
  mobile?: boolean;
  timeout?: number;
  max_age?: number;
  store_in_cache?: boolean;
  check_prompt_injection?: boolean;
};

export type GoogleSearchResponse = {
  success: true;
  data: {
    query: string;
    page?: number;
    country?: string;
    language?: string;
    count: number;
    results: Array<{
      position: number;
      title: string;
      url: string;
      snippet: string | null;
    }>;
  };
  meta: Meta;
};

export type AmazonSearchResponse = {
  success: true;
  data: {
    query: string;
    page?: number;
    marketplace?: "com" | "co.uk" | "ca" | "de" | "fr" | "it" | "es" | "in" | "co.jp" | "com.au";
    count: number;
    results: Array<{
      position: number;
      asin: string;
      url: string;
      title: string;
      price: string | null;
      rating: string | null;
      reviews: string | null;
      image_url: string | null;
      sponsored: boolean;
    }>;
  };
  meta: Meta;
};

export type AmazonProductResponse = {
  success: true;
  data: {
    marketplace?: "com" | "co.uk" | "ca" | "de" | "fr" | "it" | "es" | "in" | "co.jp" | "com.au";
    asin: string;
    url: string;
    title: string;
    price: string | null;
    rating: string | null;
    reviews: string | null;
    image_url: string | null;
    brand: string | null;
    availability: string | null;
    features: Array<string>;
  };
  meta: Meta;
};

export type MapResponse = {
  success: true;
  data: MapData;
  meta: Meta;
};

export type SearchResponse = {
  success: true;
  data: SearchData;
  meta: Meta;
};

export type SearchBody = {
  query: string;
  limit?: number;
  type?: "web" | "news";
  country?: string;
  language?: string;
  location?: string;
  time_range?: "hour" | "day" | "week" | "month" | "year";
  include_domains?: Array<string>;
  exclude_domains?: Array<string>;
  scrape_options?: {
    formats?: Array<"markdown" | "summary" | "html" | "raw_html" | "links" | "images" | "json" | "screenshot">;
    only_main_content?: boolean;
    include_links?: boolean;
    include_images?: boolean;
    include_base64_images?: boolean;
    include_selectors?: Array<string>;
    exclude_selectors?: Array<string>;
    json_prompt?: string;
    json_schema?: Record<string, unknown | null>;
    summary_max_words?: number;
    screenshot_full_page?: boolean;
    screenshot_format?: "jpeg" | "png" | "webp";
    wait_for?: number;
    wait_for_selector?: string;
    headers?: Record<string, string>;
    mobile?: boolean;
    max_age?: number;
    store_in_cache?: boolean;
    check_prompt_injection?: boolean;
  };
  timeout?: number;
};

export type AnswersResponse = {
  success: true;
  data: AnswersData;
  meta: Meta;
};

export type AnswersBody = {
  task: string;
  mode?: "fast" | "ultra";
  json_format?: Record<string, unknown | null>;
  timeout_opts?: {
    milliseconds: number;
    behavior?: "fail" | "return-partial";
  };
  tags?: Array<string>;
  zdr?: "enabled" | "disabled";
};

export type CrawlSubmitResponse = {
  success: true;
  data: CrawlJobData;
  meta: Meta;
};

export type CrawlWebhook = (string) | ({
  url: string;
  events?: Array<"started" | "page" | "completed" | "failed">;
  headers?: Record<string, string>;
  metadata?: Record<string, unknown | null>;
});

export type CrawlStatusResponse = {
  success: true;
  data: CrawlStatusData;
  meta: Meta;
};

export type CrawlErrorsResponse = {
  success: true;
  data: CrawlErrorsData;
  meta: Meta;
};

export type BatchSubmitResponse = {
  success: true;
  data: BatchJobData;
  meta: Meta;
};

export type BatchBody = {
  urls: Array<string>;
  options?: Record<string, unknown | null>;
  concurrency?: number;
  ignore_invalid_urls?: boolean;
  webhook?: CrawlWebhook;
};

export type BatchScrapeBody = {
  urls: Array<string>;
  concurrency?: number;
  ignore_invalid_urls?: boolean;
  webhook?: CrawlWebhook;
  scrape_options?: {
    formats?: Array<"markdown" | "summary" | "html" | "raw_html" | "links" | "images" | "json" | "screenshot">;
    only_main_content?: boolean;
    include_links?: boolean;
    include_images?: boolean;
    include_base64_images?: boolean;
    include_selectors?: Array<string>;
    exclude_selectors?: Array<string>;
    json_prompt?: string;
    json_schema?: Record<string, unknown | null>;
    summary_max_words?: number;
    screenshot_full_page?: boolean;
    screenshot_format?: "jpeg" | "png" | "webp";
    wait_for?: number;
    wait_for_selector?: string;
    headers?: Record<string, string>;
    mobile?: boolean;
    max_age?: number;
    store_in_cache?: boolean;
    check_prompt_injection?: boolean;
  };
};

export type BatchStatusResponse = {
  success: true;
  data: BatchStatusData;
  meta: Meta;
};

export type MonitorResponse = {
  success: true;
  data: MonitorData;
  meta: Meta;
};

export type MonitorBody = {
  name: string;
  schedule: MonitorScheduleInput;
  goal?: string | null;
  judge_enabled?: boolean;
  targets: Array<(MonitorScrapeTarget) | (MonitorCrawlTarget) | (MonitorSearchTarget)>;
  webhook?: MonitorWebhookInput;
  email?: MonitorEmailInput;
  retention_days?: number;
};

export type MonitorListResponse = {
  success: true;
  data: MonitorListData;
  meta: Meta;
};

export type MonitorPreviewResponse = {
  success: true;
  data: MonitorPreviewData;
  meta: Meta;
};

export type MonitorPreviewBody = {
  url: string;
  actions?: Array<MonitorAction>;
  wait_for?: number;
  suggestions?: boolean;
};

export type MonitorUpdateBody = {
  name?: string;
  schedule?: MonitorScheduleInput;
  goal?: string | null;
  judge_enabled?: boolean;
  targets?: Array<(MonitorScrapeTarget) | (MonitorCrawlTarget) | (MonitorSearchTarget)>;
  webhook?: {
    url: string;
    headers?: Record<string, string>;
    metadata?: Record<string, unknown | null>;
    events?: Array<"monitor.page" | "monitor.check.completed">;
    secret?: string;
    rotate_secret?: boolean;
    notify_errors_after?: number;
  } | null;
  email?: {
    to: (string) | (Array<string>);
    resend_confirmation?: boolean;
  } | null;
  retention_days?: number;
  status?: "active" | "paused";
};

export type MonitorDeleteResponse = {
  success: true;
  data: MonitorDeleteData;
  meta: Meta;
};

export type MonitorCheckResponse = {
  success: true;
  data: MonitorCheckData;
  meta: Meta;
};

export type MonitorCheckListResponse = {
  success: true;
  data: MonitorCheckListData;
  meta: Meta;
};

export type MonitorCheckDetailResponse = {
  success: true;
  data: MonitorCheckDetailData;
  meta: Meta;
};

export type LogoTokenResponse = {
  success: true;
  data: LogoTokenData;
  meta: Meta;
};

export type Meta = {
  requestId: string;
  durationMs: number | null;
  resolved?: ResolvedTarget;
};

export type BrandData = {
  url: string;
  domain: string;
  brand?: BrandBlock;
  warnings?: Array<string>;
};

export type EnrichData = {
  url: string;
  domain: string;
  brand?: EnrichBrandBlock;
  company?: CompanyInfo;
  classification?: ClassificationBlock;
};

export type ClassifyData = {
  url: string;
  domain: string;
  classification: ClassificationBlock;
};

export type CompanyData = {
  url: string;
  domain: string;
  company: CompanyInfo;
};

export type ScreenshotData = {
  url: string;
  screenshot_url: string;
  viewport: {
    width: number;
    height: number;
  };
  format: string;
  full_page: boolean;
  captured_at: string;
  device: string | null;
  device_scale_factor: number | null;
  dark_mode: boolean | null;
  selector: string | null;
  warnings?: Array<string>;
};

export type StyleguideData = {
  url: string;
  domain: string;
  dark_mode: boolean;
  styleguide: Styleguide;
  exports: {
    css: string;
    tailwind: Record<string, unknown | null>;
  };
};

export type ResolveData = {
  query: string;
  results: Array<ResolveResultItem>;
  count: number;
  live_used: boolean;
  warnings: Array<string>;
};

export type TransactionData = {
  descriptor: string;
  kind: "merchant" | "person" | "transfer" | "fee" | "atm" | "refund" | "unknown";
  merchant: {
    name: string | null;
    domain: string | null;
    url: string | null;
    confidence: number | null;
    source: "curated" | "index" | "live" | null | null;
  } | null;
  candidates: Array<ResolveResultItem>;
  payment_processor: string | null;
  location: {
    city: string | null;
    region: string | null;
    country: string | null;
  };
  category: string | null;
  logo_url: string | null;
  brand?: {
    colors?: ColorsBlock;
    fonts?: {
      families: Array<string>;
    };
    logos?: LogosBlock;
    images?: ImagesBlock;
    design_tokens?: DesignTokens;
    social_links?: Record<string, string>;
  };
  parsed_by: "model" | "rules";
  warnings: Array<string>;
};

export type ScrapeData = {
  url: string;
  final_url: string;
  domain: string | null;
  status_code: number | null;
  metadata: ScrapeMetadata;
  markdown?: MarkdownBlock;
  summary?: SummaryBlock;
  html?: HtmlBlock;
  raw_html?: HtmlBlock;
  links?: LinksBlock;
  images?: ScrapeImagesBlock;
  json?: JsonBlock;
  screenshot?: ScrapeScreenshotBlock;
  pdf?: PdfBlock;
  prompt_injection?: PromptInjectionBlock;
  warnings?: Array<string>;
};

export type MapData = {
  url: string;
  domain: string | null;
  links: Array<MapLinkItem>;
  count: number;
  total_discovered: number;
  sources: {
    sitemap: number;
    links: number;
  };
  sitemaps_used: Array<string>;
};

export type SearchData = {
  query: string;
  type: "web" | "news";
  results: Array<SearchResultItem>;
  count: number;
  scraped: number;
  warnings: Array<string>;
};

export type AnswersData = {
  json_content: Record<string, unknown | null>;
  sources: Array<string>;
  partial: boolean;
  key_metadata: {
    credits_consumed: number;
    credits_remaining: number | null;
  };
};

export type CrawlJobData = {
  id: string;
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  queue_position?: number;
  url: string;
  limit: number;
  max_depth: number;
  created_at: string;
  expires_at: string;
  webhook?: CrawlWebhookData;
};

export type CrawlStatusData = {
  id: string;
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  queue_position?: number;
  url: string;
  total: number;
  completed: number;
  failed: number;
  credits_used: number;
  created_at: string;
  started_at: string | null;
  finished_at: string | null;
  expires_at: string;
  error: string | null;
  kind: "crawl" | "batch";
  endpoint: string;
  skipped?: SkippedUrls;
  next: string | null;
  data: Array<CrawlPage>;
};

export type CrawlErrorsData = {
  id: string;
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  failed: Array<{
    url: string;
    depth: number;
    status_code: number | null;
    error: string | null;
    error_code: string | null;
  }>;
  failed_total: number;
  skipped: SkippedUrls;
  next: string | null;
};

export type BatchJobData = {
  id: string;
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  queue_position?: number;
  endpoint: string;
  url_count: number;
  invalid_urls: Array<string>;
  created_at: string;
  expires_at: string;
  webhook?: CrawlWebhookData;
};

export type BatchItem = {
  url: string;
  depth: number;
  status_code: number | null;
  ok: boolean;
  error: string | null;
  error_code: string | null;
  [field: string]: unknown;
};

export type BatchStatusData = Omit<CrawlStatusData, "data"> & { data: BatchItem[] };

export type MonitorData = {
  id: string;
  name: string;
  status: "active" | "paused";
  schedule: {
    cron: string;
    timezone: string;
    text: string | null;
  };
  next_run_at: string | null;
  last_run_at: string | null;
  current_check_id: string | null;
  goal: string | null;
  judge_enabled: boolean;
  targets: Array<(MonitorScrapeTarget) | (MonitorCrawlTarget) | (MonitorSearchTarget)>;
  webhook: {
    url: string;
    headers: Record<string, string>;
    metadata: Record<string, unknown | null>;
    events: Array<"monitor.page" | "monitor.check.completed">;
    notify_errors_after: number;
    secret: string;
  } | null;
  email: {
    to: Array<string>;
    recipients: Array<{
      address: string;
      status: "active" | "pending" | "unsubscribed";
      confirmation_sent_at: string | null;
      confirmed_at: string | null;
      unsubscribed_at: string | null;
    }>;
  } | null;
  retention_days: number;
  estimated_credits_per_check: number;
  estimated_credits_per_month: number;
  last_check_summary: (MonitorSummary) & ({
    check_id: string;
    status: "queued" | "running" | "completed" | "failed" | "partial" | "skipped_overlap" | "skipped_no_credits";
    finished_at: string;
  } | null);
  thumbnail_url: string | null;
  created_at: string;
  updated_at: string;
};

export type MonitorScheduleInput = {
  cron?: string;
  text?: string;
  timezone?: string;
};

export type MonitorScrapeTarget = {
  id?: string;
  type: "scrape";
  urls: Array<string>;
  scrape_options?: {
    only_main_content?: boolean;
    content_scope?: "all" | "content" | "article";
    wait_for?: number;
    actions?: Array<MonitorAction>;
    include_links?: boolean;
    include_images?: boolean;
    include_selectors?: Array<string>;
    exclude_selectors?: Array<string>;
  };
  change_tracking?: MonitorChangeTracking;
};

export type MonitorCrawlTarget = {
  id?: string;
  type: "crawl";
  url: string;
  crawl_options?: MonitorCrawlOptions;
  scrape_options?: {
    only_main_content?: boolean;
    content_scope?: "all" | "content" | "article";
    wait_for?: number;
    actions?: Array<MonitorAction>;
    include_links?: boolean;
    include_images?: boolean;
    include_selectors?: Array<string>;
    exclude_selectors?: Array<string>;
  };
  change_tracking?: MonitorChangeTracking;
};

export type MonitorSearchTarget = {
  id?: string;
  type: "search";
  queries: Array<string>;
  search_options?: {
    type?: "web" | "news";
    limit?: number;
    country?: string | null;
    language?: string | null;
    location?: string | null;
    time_range?: "hour" | "day" | "week" | "month" | "year" | null | null;
    include_domains?: Array<string>;
    exclude_domains?: Array<string>;
  };
  scrape_results?: boolean;
};

export type MonitorWebhookInput = {
  url: string;
  headers?: Record<string, string>;
  metadata?: Record<string, unknown | null>;
  events?: Array<"monitor.page" | "monitor.check.completed">;
  secret?: string;
  rotate_secret?: boolean;
  notify_errors_after?: number;
};

export type MonitorEmailInput = {
  to: (string) | (Array<string>);
  resend_confirmation?: boolean;
};

export type MonitorListData = {
  monitors: Array<MonitorData>;
  total: number;
  next: string | null;
};

export type MonitorPreviewData = {
  url: string;
  final_url: string;
  status_code: number | null;
  title: string | null;
  favicon: string | null;
  viewport: {
    width: number;
    height: number;
  };
  page: {
    width: number;
    height: number;
  };
  screenshot: {
    data: string;
    width: number;
    height: number;
    truncated: boolean;
  };
  elements: Array<{
    s: string;
    t: string;
    k: "text" | "image" | "link" | "button" | "input" | "password" | "block";
    r: Array<number>;
    p: number;
    x?: string;
    i?: string;
  }>;
  elements_truncated: boolean;
  text: {
    all: string;
    content: string;
    article: string;
  };
  price: {
    detected: {
      amount: number;
      currency: string | null;
      text: string | null;
      source: string;
      selector: string | null;
      rect: Array<number> | null;
    } | null;
    availability: string | null;
    candidates: Array<{
      amount: number;
      currency: string | null;
      text: string;
      selector: string;
      rect: Array<number>;
    }>;
  };
  suggestions: Array<string>;
  warnings: Array<string>;
  fetch_method: string | null;
};

export type MonitorAction = {
  type: "click" | "type" | "press" | "wait" | "scroll";
  selector?: string;
  text?: string;
  key?: "Enter" | "Tab" | "Escape" | "Space" | "ArrowDown" | "ArrowUp" | "ArrowLeft" | "ArrowRight" | "PageDown" | "PageUp" | "Home" | "End" | "Backspace";
  ms?: number;
  to?: ("top" | "bottom") | (number);
};

export type MonitorDeleteData = {
  id: string;
  deleted: true;
};

export type MonitorCheckData = {
  id: string;
  monitor_id: string;
  status: "queued" | "running" | "completed" | "failed" | "partial" | "skipped_overlap" | "skipped_no_credits";
  trigger: "scheduled" | "manual";
  scheduled_for: string | null;
  started_at: string | null;
  finished_at: string | null;
  estimated_credits: number | null;
  actual_credits: number;
  summary: MonitorSummary;
  target_results: Array<Record<string, unknown | null>> | null;
  error: string | null;
  created_at: string;
  updated_at: string;
};

export type MonitorCheckListData = {
  checks: Array<MonitorCheckData>;
  total: number;
  next: string | null;
};

export type MonitorCheckDetailData = (MonitorCheckData) & ({
  notifications: {
    webhook: {
      pending: number;
      delivered: number;
      failed: number;
    } | null;
    email: {
      pending: number;
      sent: number;
      failed: number;
    } | null;
  };
  pages: Array<MonitorCheckPage>;
  next: string | null;
});

export type LogoTokenData = {
  token: string;
  cdn_url: string;
  example: string;
  quota: number | null;
  used: number;
  period: string | null;
};

export type ResolvedTarget = {
  query: string;
  name: string | null;
  domain: string | null;
  url: string | null;
  confidence: number | null;
  source: string | null;
  live_used: boolean;
  credits: number;
  candidates?: Array<{
    name: string;
    domain: string;
    confidence: number;
  }>;
};

export type BrandBlock = {
  colors?: ColorsBlock;
  fonts?: {
    families: Array<string>;
  };
  logos?: LogosBlock;
  images?: ImagesBlock;
  design_tokens?: DesignTokens;
  social_links?: Record<string, string>;
};

export type EnrichBrandBlock = {
  colors?: ColorsBlock;
  fonts?: {
    families: Array<string>;
  };
  logos?: LogosBlock;
  images?: ImagesBlock;
  design_tokens?: DesignTokens;
};

export type CompanyInfo = {
  name: string | null;
  emails: Array<string>;
  addresses: Array<string>;
  social_links?: Record<string, string>;
  links?: {
    about: string | null;
    pricing: string | null;
    careers: string | null;
    contact: string | null;
    blog: string | null;
    docs: string | null;
  };
  firmographics?: Firmographics;
};

export type ClassificationBlock = {
  iab_id: string;
  iab_parent_id: string | null;
  category: string;
  subcategory: string | null;
  description: string;
  tagline_description?: string;
  long_description?: string;
  stock_tickers?: Array<string>;
  isins?: Array<string>;
} | null;

export type Styleguide = {
  color_scheme: "light" | "dark" | null | null;
  colors: {
    primary: string | null;
    secondary: string | null;
    accent: string | null;
    background: string | null;
    surface: string | null;
    text: string | null;
    text_muted: string | null;
    heading: string | null;
    link: string | null;
    border: string | null;
  };
  palette: Array<{
    hex: string;
    role: string;
  }>;
  typography: {
    font_families: {
      heading: FontFamilyRef;
      body: FontFamilyRef;
      mono: FontFamilyRef;
    };
    styles: {
      h1: TextStyle;
      h2: TextStyle;
      h3: TextStyle;
      h4: TextStyle;
      h5: TextStyle;
      h6: TextStyle;
      body: TextStyle;
      small: TextStyle;
      label: TextStyle;
      nav: TextStyle;
    };
    base_font_size: string | null;
    scale: {
      ratio: number;
      name: string | null;
    } | null;
    web_fonts: {
      google_fonts: Array<string>;
      adobe_fonts: Array<string>;
    };
  };
  spacing: {
    base_unit: string | null;
    scale: Array<string>;
  };
  radius: {
    small: string | null;
    medium: string | null;
    large: string | null;
    full: boolean;
    scale: Array<string>;
    button: string | null;
    input: string | null;
    card: string | null;
  };
  shadows: {
    small: string | null;
    medium: string | null;
    large: string | null;
    scale: Array<string>;
  };
  borders: {
    width: string | null;
    color: string | null;
  };
  components: {
    button_primary: StyleguideButton;
    button_secondary: StyleguideButton;
    input: {
      background: string | null;
      text_color: string | null;
      border_color: string | null;
      border_radius: string | null;
      height?: string | null;
      padding?: string | null;
      font_size?: string | null;
    } | null;
    card: {
      background: string | null;
      border_color: string | null;
      border_width: string | null;
      border_radius: string | null;
      box_shadow: string | null;
      padding: string | null;
    } | null;
    link: {
      color: string | null;
      text_decoration: string | null;
      font_weight: number | null;
    } | null;
  };
  breakpoints: Array<string>;
  css_variables: Record<string, string>;
};

export type ResolveResultItem = {
  name: string;
  domain: string;
  url: string;
  confidence: number;
  source: "curated" | "index" | "live";
};

export type ColorsBlock = {
  brand_colors: Array<ColorItem>;
  code_colors?: Record<string, Array<CodeColorItem>>;
  screenshot_colors?: Array<ColorItem>;
  roles?: {
    primary: string | null;
    secondary: string | null;
    background: string | null;
    text: string | null;
    link: string | null;
  };
};

export type LogosBlock = {
  primary: LogoObject;
  secondary: Array<LogoObject>;
  favicon_url: string | null;
  icon_url: string | null;
  apple_touch_icon: string | null;
};

export type ImagesBlock = {
  og_image: string | null;
  twitter_image: string | null;
  assets?: Array<BrandAssetItem>;
  screenshot_url: string | null;
};

export type DesignTokens = {
  color_scheme: "light" | "dark" | null | null;
  colors: {
    primary: string | null;
    secondary: string | null;
    background: string | null;
    text: string | null;
    heading: string | null;
    link: string | null;
  };
  typography: {
    body: {
      font_family: string | null;
      font_stack: Array<string>;
      font_size: string | null;
      font_weight: number | null;
      line_height: string | null;
    };
    heading: {
      font_family: string | null;
      font_stack: Array<string>;
      font_weight: number | null;
    };
    sizes: {
      h1: string | null;
      h2: string | null;
      h3: string | null;
      body: string | null;
    };
  };
  components: {
    button_primary: ButtonTokens;
    button_secondary: ButtonTokens;
    input: {
      background: string | null;
      text_color: string | null;
      border_color: string | null;
      border_radius: string | null;
    } | null;
  };
  border_radius: string | null;
};

export type ScrapeMetadata = {
  source_url: string | null;
  final_url: string | null;
  status_code: number | null;
  title: string | null;
  description: string | null;
  language: string | null;
  canonical_url: string | null;
  favicon: string | null;
  author: string | null;
  site_name: string | null;
  published_time: string | null;
  modified_time: string | null;
  robots: string | null;
  keywords: Array<string>;
  open_graph: Record<string, string>;
  twitter: Record<string, string>;
  json_ld: Array<unknown | null>;
  headings: Array<{
    level: number;
    text: string;
  }>;
  contact?: {
    phones: Array<string>;
    emails: Array<string>;
    hours: Array<string>;
  };
  content_type: "text/html" | "application/pdf";
  page_count?: number;
  cache_state?: "hit" | "miss";
  cached_at?: string;
};

export type MarkdownBlock = {
  content: string;
  char_count: number;
  word_count: number;
  truncated: boolean;
  main_content_only: boolean;
};

export type SummaryBlock = {
  text: string | null;
  model: string | null;
};

export type HtmlBlock = {
  content: string;
  char_count: number;
  truncated: boolean;
  main_content_only?: boolean;
};

export type LinksBlock = {
  internal: Array<LinkItem>;
  external: Array<LinkItem>;
  count: number;
};

export type ScrapeImagesBlock = {
  assets: Array<ImageItem>;
  og_image: string | null;
  twitter_image: string | null;
  count: number;
};

export type JsonBlock = {
  data: Record<string, unknown | null> | null;
  model: string | null;
};

export type ScrapeScreenshotBlock = {
  url: string;
  viewport: {
    width: number;
    height: number;
  };
  full_page: boolean;
  format: "jpeg" | "png" | "webp";
};

export type PdfBlock = {
  page_count: number;
  pages_parsed: number;
  truncated: boolean;
};

export type PromptInjectionBlock = {
  detected: boolean;
  reason: string | null;
  complete: boolean;
  model: string | null;
};

export type MapLinkItem = {
  url: string;
  title: string | null;
  description: string | null;
  lastmod: string | null;
  source: "sitemap" | "links";
};

export type SearchResultItem = {
  position: number;
  url: string;
  title: string | null;
  description: string | null;
  date: string | null;
  source: string | null;
  image_url: string | null;
  scrape?: (ScrapeData) & (unknown);
  scrape_error?: {
    error: string;
    error_code: "INVALID_REQUEST" | "PAYLOAD_TOO_LARGE" | "NOT_FOUND" | "CONFLICT" | "UNAUTHORIZED" | "FORBIDDEN" | "CREDITS_EXHAUSTED" | "RATE_LIMITED" | "CONCURRENCY_LIMITED" | "URL_BLOCKED" | "URL_NOT_PERMITTED" | "NAME_NOT_RESOLVED" | "DNS_RESOLUTION_FAILED" | "TARGET_BLOCKED" | "TARGET_CONNECTION_FAILED" | "TARGET_TIMEOUT" | "TARGET_SSL_ERROR" | "TARGET_SERVER_ERROR" | "TARGET_CLIENT_ERROR" | "TARGET_NOT_A_PAGE" | "NO_LINKS_FOUND" | "TARGET_UNLOADABLE" | "TARGET_ELEMENT_NOT_FOUND" | "RESEARCH_INCONCLUSIVE" | "TIMEOUT" | "SERVICE_BUSY" | "SERVICE_UNAVAILABLE" | "INTERNAL_ERROR";
  };
};

export type CrawlWebhookData = {
  url: string;
  events: Array<string>;
  secret: string;
};

export type SkippedUrls = Record<string, {
  count: number;
  samples: Array<string>;
}>;

export type CrawlPage = ({
  url: string;
  depth: number;
  status_code: number | null;
  ok: boolean;
  error: string | null;
  error_code: string | null;
}) & (ScrapeData);

export type MonitorSummary = {
  total_pages: number;
  same: number;
  new: number;
  changed: number;
  removed: number;
  error: number;
};

export type MonitorChangeTracking = {
  modes?: Array<"markdown" | "json" | "visual" | "price" | "number">;
  json_prompt?: string;
  json_schema?: Record<string, unknown | null>;
  visual?: {
    area?: "viewport" | "two_viewports" | "full_page" | "region";
    region?: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
    selector?: string;
    threshold?: number;
  };
  price?: {
    selector?: string;
    ignore_below?: number;
    track_availability?: boolean;
    alert?: MonitorAlertRules;
  };
  number?: {
    alert?: MonitorAlertRules;
  };
  keywords?: {
    words: Array<string>;
    when?: "appear" | "disappear" | "any";
    case_sensitive?: boolean;
  };
  ignore_dates?: boolean;
  ignore_text?: Array<string>;
  ignore_order?: boolean;
  notify_on?: Array<"added" | "removed" | "changed">;
  only_new_content?: boolean;
};

export type MonitorCrawlOptions = {
  limit?: number;
  max_depth?: number;
  include_paths?: Array<string>;
  exclude_paths?: Array<string>;
  allow_subdomains?: boolean;
  ignore_query_params?: boolean;
  respect_robots_txt?: boolean;
  use_sitemap?: boolean;
  delay_ms?: number;
  concurrency?: number;
};

export type MonitorCheckPage = {
  target_id: string;
  url: string;
  status: "same" | "new" | "changed" | "removed" | "error";
  status_code: number | null;
  error: string | null;
  title: string | null;
  previous_check_id: string | null;
  is_meaningful: boolean | null;
  judgment: MonitorJudgment;
  diff: MonitorDiff;
  snapshot: {
    json?: Record<string, unknown | null> | null;
    price?: {
      amount: number | null;
      currency: string | null;
      availability: string | null;
    };
    number?: {
      value: number | null;
      text: string | null;
    };
    keywords?: Array<string>;
    visual?: {
      image: string | null;
      width: number;
      height: number;
    };
    search?: {
      query: string;
      position: number | null;
      description: string | null;
      date: string | null;
      source: string | null;
    };
  } | null;
};

export type Firmographics = {
  industry: string | null;
  employee_range: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1001-5000" | "5001-10000" | "10001+" | null | null;
  founded_year: number | null;
  headquarters: {
    locality: string | null;
    region: string | null;
    country_code: string | null;
  } | null;
  linkedin_url: string | null;
  source: "people_data_labs" | "bigpicture";
  attribution: string;
} | null;

export type FontFamilyRef = {
  family: string;
  stack: Array<string>;
} | null;

export type TextStyle = {
  font_family: string | null;
  font_size: string | null;
  font_weight: number | null;
  line_height: string | null;
  letter_spacing: string | null;
  text_transform: string | null;
} | null;

export type StyleguideButton = (ButtonTokens) & ({
  font_family?: string | null;
  font_size?: string | null;
  height?: string | null;
  padding?: string | null;
  text_transform?: string | null;
  letter_spacing?: string | null;
  box_shadow?: string | null;
} | null);

export type ColorItem = {
  color: string;
  hex: string;
  name: string;
  source?: string;
};

export type CodeColorItem = {
  color: string;
  group: string;
  distance: number;
  name: string;
};

export type LogoObject = {
  url: string | null;
  width?: number | null;
  height?: number | null;
} | null;

export type BrandAssetItem = {
  url: string;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
};

export type ButtonTokens = {
  background: string | null;
  text_color: string | null;
  border_color: string | null;
  border_radius: string | null;
  font_weight: number | null;
} | null;

export type LinkItem = {
  url: string;
  text: string | null;
  title: string | null;
  rel: string | null;
};

export type ImageItem = {
  url: string;
  alt: string | null;
  width: number | null;
  height: number | null;
  loading?: string | null;
};

export type MonitorAlertRules = {
  below?: number;
  above?: number;
  drop_percent?: number;
  rise_percent?: number;
};

export type MonitorJudgment = {
  meaningful: boolean;
  confidence: "high" | "medium" | "low";
  reason: string;
  meaningful_changes: Array<{
    type: "added" | "removed" | "changed";
    before: string | null;
    after: string | null;
    reason: string | null;
  }>;
} | null;

export type MonitorDiff = {
  text?: string | null;
  hunks?: Array<MonitorDiffHunk>;
  added_lines?: number;
  removed_lines?: number;
  truncated?: boolean;
  too_large?: boolean;
  fields?: Record<string, {
    previous?: unknown | null;
    current?: unknown | null;
    change: "added" | "removed" | "changed";
  }>;
  changed_fields?: number;
  fields_truncated?: boolean;
  price?: {
    previous: {
      amount: number | null;
      currency: string | null;
      availability: string | null;
    };
    current: {
      amount: number | null;
      currency: string | null;
      availability: string | null;
    };
    change: number | null;
    change_percent: number | null;
  };
  number?: {
    previous: number | null;
    current: number | null;
    previous_text: string | null;
    current_text: string | null;
    change: number | null;
    change_percent: number | null;
  };
  visual?: {
    ratio: number;
    threshold: number;
    boxes: Array<{
      x: number;
      y: number;
      width: number;
      height: number;
    }>;
    size_changed: boolean;
    previous_image: string | null;
    current_image: string | null;
  };
  keywords?: {
    appeared: Array<string>;
    disappeared: Array<string>;
  };
  alert?: {
    matched: boolean;
    reasons: Array<string>;
  };
} | null;

export type MonitorDiffHunk = {
  old_start: number;
  old_lines: number;
  new_start: number;
  new_lines: number;
  lines: Array<{
    type: "added" | "removed" | "context";
    content: string;
  }>;
};
