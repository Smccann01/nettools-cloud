import assert from "node:assert/strict";
import test from "node:test";

const homepage = new URL("/", process.env.NETTOOLS_TEST_ORIGIN ?? "http://127.0.0.1:3000");
const html = "text/html";
const markdown = "text/markdown";
const cases = [
  ["*/*", html],
  ["text/*", html],
  ["text/html", html],
  ["text/markdown", markdown],
  ["text/markdown; charset=UTF-8", markdown],
  ["text/html, text/markdown;q=0.2", html],
  ["text/markdown;q=0.4, text/html;q=0.9", html],
  ["text/html;q=0.2, text/markdown;q=0.9", markdown],
  ["text/markdown, */*;q=0.8", markdown],
  ["text/markdown;q=0.5, */*;q=1", html],
  ["text/markdown;q=0, */*", html],
  ["text/html;q=0, text/*", markdown],
];

for (const [accept, expected] of cases) {
  test(`GET / with Accept ${accept} serves ${expected}`, async () => {
    const response = await fetch(homepage, { headers: { Accept: accept } });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type")?.split(";")[0], expected);
    assert.match(response.headers.get("cache-control") ?? "", /\bno-store\b/i);
    const links = response.headers.get("link") ?? "";
    assert.match(links, /<\/home\.md>;\s*rel="alternate"/);
    assert.match(links, /<\/llms\.txt>;\s*rel="describedby"/);
    const body = await response.text();
    assert.match(body, expected === markdown ? /^# NetTools Cloud\b/ : /<html\b/i);
  });
}

test("HEAD advertises the requested Markdown representation", async () => {
  const response = await fetch(homepage, { method: "HEAD", headers: { Accept: markdown } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type")?.split(";")[0], markdown);
  assert.equal(await response.text(), "");
});
