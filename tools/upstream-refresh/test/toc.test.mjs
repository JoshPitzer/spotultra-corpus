import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { pageFile } from "../lib/cache/layout.mjs";
import { pageUrl, tocPages } from "../lib/cache/toc.mjs";

const base = "https://learn.example.test/en-us/rest/api/power-bi/";

test("the table of contents gives every leaf page once, in code-unit order", () => {
  const toc = { items: [{ href: "./" }, { href: "widgets", children: [{ href: "widgets/get-widget" }, { href: "widgets/Add-widget" }] }, { href: "gadgets(preview)" }, { href: "widgets/get-widget" }] };
  assert.deepEqual(tocPages(toc, base), ["gadgets(preview)", "widgets/Add-widget", "widgets/get-widget"]);
});

test("hrefs that leave the page base are refused", () => {
  for (const href of ["../fabric/items", "widgets/../../x", "https://elsewhere.example.test/x", "//elsewhere.example.test/x", "/en-us/rest/api/power-bi/x", "a\\b", "a?x=1", "a//b", "mailto:x"]) {
    assert.throws(() => tocPages({ items: [{ href }] }, base), /Learn table of contents href/, href);
  }
  assert.throws(() => tocPages({}, base), /no items array/);
});

test("page URLs stay under the page base", () => {
  assert.equal(pageUrl("widgets/get-widget", base), `${base}widgets/get-widget`);
  assert.throws(() => pageUrl("..", base), /\.\. segment/);
});

test("page files stay inside the pages directory", () => {
  const directory = path.join("cache", "power-bi-learn");
  assert.equal(pageFile(directory, "widgets/get-widget"), path.resolve(directory, "pages", "widgets", "get-widget.md"));
  assert.throws(() => pageFile(directory, "../../escape"), /outside/);
});
