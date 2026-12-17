# Prefetch for TypeScript

Read websites as Markdown, retrieve company profiles, search the web, and run crawls with the [Prefetch API](https://docs.prefetch.io).

## Get started

Requires Node.js 20+ (ES modules). From this repository's root, run

```sh
npm ci
npm run build
```

In a separate project, run `npm install /absolute/path/to/prefetch-typescript` after building the SDK. Set `PREFETCH_API_KEY` to a [dashboard key](https://prefetch.io/dashboard) in your server environment.

```typescript
import { Prefetch } from "@prefetch/sdk";

const client = new Prefetch();
const page = await client.scrape({ url: "https://example.org", formats: ["markdown", "links"] });
console.log(page.data.markdown?.content);
```

## Start a crawl and check its progress

Use this snippet with the client above. Submission returns a job ID. A single status call may still report `pending` or `running`. Check again later and page through results with `skip` and `limit`.

```typescript
const job = await client.crawl({ url: "https://example.org", limit: 5 });
const status = await client.crawlStatus(job.data.id, { skip: 0, limit: 5 });
console.log(status.data.status);
```

## Requests and errors

Pass a typed options object after any path arguments, as in `client.batchStatus("brand", id, { limit: 10 })`. `new Prefetch({ apiKey, baseUrl, timeoutMs: 120000 })` overrides the defaults. Catch `PrefetchError` and inspect `status` and `body`. Fetch and timeout errors propagate directly.

The client keeps the full JSON response, including `data` and `meta` when present. The default timeout is 120 seconds. Requests are never automatically retried. Check `error_code`, `retryable`, and `retryAfterSeconds` before retrying. Repeating a submission can create a second job.

## Methods

Use the [API documentation](https://docs.prefetch.io) for available fields and credit costs. Batch operations accept `scrape`, `brand`, `company`, `enrich`, `classify`, `styleguide`, or `screenshot` as the endpoint. Availability of browser sessions and specialized scrapers depends on the server deployment.

| Method | HTTP request |
| --- | --- |
| `openBrowser` | `POST /browser` |
| `listBrowsers` | `GET /browser` |
| `getBrowser` | `GET /browser/{id}` |
| `closeBrowser` | `DELETE /browser/{id}` |
| `browserActions` | `POST /browser/{id}/actions` |
| `brand` | `GET /brand` |
| `enrich` | `GET /enrich` |
| `classify` | `GET /classify` |
| `company` | `GET /company` |
| `screenshot` | `GET /screenshot` |
| `styleguide` | `GET /styleguide` |
| `resolve` | `GET /resolve` |
| `transaction` | `POST /transaction` |
| `scrape` | `POST /scrape` |
| `googleSearch` | `POST /scrape/google/search` |
| `amazonSearch` | `POST /scrape/amazon/search` |
| `amazonProduct` | `POST /scrape/amazon/product` |
| `map` | `GET /map` |
| `search` | `POST /search` |
| `answers` | `POST /answers` |
| `crawl` | `POST /crawl` |
| `crawlStatus` | `GET /crawl/{id}` |
| `cancelCrawl` | `DELETE /crawl/{id}` |
| `crawlErrors` | `GET /crawl/{id}/errors` |
| `batch` | `POST /batch/{endpoint}` |
| `batchStatus` | `GET /batch/{endpoint}/{id}` |
| `cancelBatch` | `DELETE /batch/{endpoint}/{id}` |
| `batchErrors` | `GET /batch/{endpoint}/{id}/errors` |
| `createMonitor` | `POST /monitor` |
| `listMonitors` | `GET /monitor` |
| `previewMonitor` | `POST /monitor/preview` |
| `getMonitor` | `GET /monitor/{id}` |
| `updateMonitor` | `PATCH /monitor/{id}` |
| `deleteMonitor` | `DELETE /monitor/{id}` |
| `runMonitor` | `POST /monitor/{id}/run` |
| `monitorChecks` | `GET /monitor/{id}/checks` |
| `monitorCheck` | `GET /monitor/{id}/checks/{checkId}` |
| `logoToken` | `GET /logo/token` |
| `rotateLogoToken` | `POST /logo/token/rotate` |

## Tests

Run `npm test`. Tests use a local HTTP server and a dummy key.

## License

[MIT](LICENSE)
