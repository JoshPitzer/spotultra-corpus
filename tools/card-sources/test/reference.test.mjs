import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import { reference } from "../src/commands/reference.mjs";
import { fetchPages } from "../src/reference/fetch.mjs";
import { htmlToText } from "../src/reference/html.mjs";
import { createFixture, deleteUrl, listUrl } from "./support/fixture.mjs";
import { config, options } from "./support/options.mjs";

let fixture;

beforeEach(() => {
  fixture = createFixture();
});

afterEach(() => fixture.remove());

const page = (body) => `<html><nav>menu</nav><main id="main"><h1>Title</h1><script>x()</script><p>Body &amp; more&#39;s</p>${body}</main><footer>f</footer></html>`;
const stub = (pages) => async (url) => (pages[url] ? { ok: true, text: async () => pages[url] } : { ok: false, text: async () => "" });

describe("reference pages", () => {
  it("keeps the main content only, without scripts, and decodes entities", () => {
    assert.equal(htmlToText(page(""), config.html), "Title\nBody & more's");
  });

  it("returns no text for a page without main content", () => {
    assert.equal(htmlToText("<html><body>none</body></html>", config.html), "");
  });

  it("fetches each page and lists those that fail", async () => {
    const result = await fetchPages([listUrl, deleteUrl], stub({ [listUrl]: page("") }), config);
    assert.deepEqual(Object.keys(result.pages), [listUrl]);
    assert.deepEqual(result.missing, [deleteUrl]);
  });

  it("writes the cited pages to a file outside the repository", async () => {
    const out = path.join(fixture.root, "pages.json");
    const report = await reference(options(fixture, { out }), config, stub({ [listUrl]: page(""), [deleteUrl]: page("") }));
    assert.deepEqual(report, { urls: 2, fetched: 2, missing: [] });
    assert.deepEqual(Object.keys(JSON.parse(readFileSync(out, "utf8"))), [listUrl, deleteUrl].sort());
  });

  it("refuses an output file inside the repository", async () => {
    await assert.rejects(reference(options(fixture, { out: path.join(fixture.corpus, "pages.json") }), config, stub({})), /outside the repository/);
  });
});
