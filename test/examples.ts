import { Prefetch } from "@prefetch/sdk";

// Compile the public package interface without sending live requests.
async function examples(client: Prefetch) {
  const page = await client.scrape({ url: "https://example.org", formats: ["markdown", "links"] });
  console.log(page.data.markdown?.content);
  const job = await client.crawl({ url: "https://example.org", limit: 5 });
  const status = await client.crawlStatus(job.data.id, { skip: 0, limit: 5 });
  console.log(status.data.status);
  await client.brand({ url: "example.org", css: false });
  await client.batchStatus("brand", job.data.id, { limit: 10 });
}
