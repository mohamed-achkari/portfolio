import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(url = "http://localhost/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(url, {
      headers: {
        accept: "text/html",
        "x-forwarded-host": "evil.example",
        "x-forwarded-proto": "javascript",
      },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished portfolio narrative", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Mohamed Achkari Begdouri/);
  assert.match(html, /mohamed-portrait\.png/);
  assert.match(html, /Software Engineer/);
  assert.match(html, /I follow difficult problems/);
  assert.match(html, /Golden Sweet/);
  assert.match(html, /coWorkflow/);
  assert.match(html, /Decentralized VPN research/);
  assert.match(html, /Code Execution Platform/);
  assert.match(html, /Falcon Wings/);
  assert.match(html, /Contact details pending/);
  assert.match(html, /<main\b/i);
  assert.match(html, /<nav\b/i);
  assert.match(html, /<h1\b/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("does not trust request forwarding headers for canonical metadata", async () => {
  const response = await render("https://evil.example/");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.doesNotMatch(html, /evil\.example|javascript:\/\//i);
  assert.match(html, /https?:\/\/[^\"']+\/og\.png/);
});

test("keeps the implementation factual and accessibility-aware", async () => {
  const [portfolio, styles, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/portfolio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(portfolio, /aria-modal="true"/);
  assert.match(portfolio, /event\.key === "Escape"/);
  assert.match(portfolio, /trigger\.focus/);
  assert.match(portfolio, /aria-live="polite"/);
  assert.match(portfolio, /Skip to main content/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.match(styles, /prefers-reduced-transparency:\s*reduce/);
  assert.match(styles, /prefers-contrast:\s*more/);
  assert.match(styles, /forced-colors:\s*active/);
  assert.match(layout, /\/og\.png/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await access(new URL("../public/og.png", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
});
