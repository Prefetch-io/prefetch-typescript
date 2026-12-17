import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { Prefetch, PrefetchError } from "../dist/index.js";

test("GET, JSON, pagination, errors and redirects", async t => {
  const calls = [];
  const server = createServer(async (req, res) => {
    let body = "";
    for await (const chunk of req) body += chunk;
    calls.push([req.method, req.url, req.headers["x-api-key"], body]);
    if (req.url === "/search") {
      res.writeHead(429).end('{"error":"slow down","retryable":true}');
    } else if (req.url === "/brand") {
      res.writeHead(302, { location: "/next" }).end();
    } else res.end('{"success":true,"data":{"id":"a"}}');
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const client = new Prefetch({ apiKey: "test", baseUrl: "http://127.0.0.1:" + server.address().port });
  await client.brand({ url: "a&b", css: false });
  const result = await client.scrape({ url: "a", formats: ["links"] });
  await client.batchStatus("scrape", result.data.id, { skip: 1 });
  await assert.rejects(client.search({ query: "x" }), e =>
    e instanceof PrefetchError && e.status === 429 && e.body.retryable);
  await assert.rejects(client.brand({}), { status: 302 });
  assert.equal(calls.length, 5);
  assert.deepEqual(calls.slice(0, 3), [
    ["GET", "/brand?url=a%26b&css=false", "test", ""],
    ["POST", "/scrape", "test", '{"url":"a","formats":["links"]}'],
    ["GET", "/batch/scrape/a?skip=1", "test", ""],
  ]);
});
