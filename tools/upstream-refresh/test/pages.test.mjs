import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { requirePages } from "../lib/cache/manifest.mjs";
import { baselineCommand } from "../lib/commands/baseline.mjs";
import { compareCommand } from "../lib/commands/compare.mjs";
import { fetchCommand } from "../lib/commands/fetch.mjs";
import { comparePages } from "../lib/compare/pages.mjs";
import { compilePages } from "../lib/config/compile.mjs";
import { loadConfig } from "../lib/config.mjs";
import { configurationProblems } from "../lib/config/validate.mjs";
import { readItemPages } from "../lib/corpus/item-pages.mjs";
import { fetchPages } from "../lib/fetch/pages.mjs";
import { readJson, readText } from "../lib/files.mjs";
import { repositoryRoot, toolRoot } from "../lib/locations.mjs";
import { config, withTemporary, write } from "./helpers.mjs";
import { withServer } from "./local-server.mjs";

const shipped = readJson(path.join(toolRoot, "config.json"));
const article = (updated, text) => `---\nupdated_at: ${updated}\n---\n${text}\n`;
const itemsOf = (...items) => ({ items: items.map((urls, position) => ({ id: position + 1, definition_sources: urls.map((url) => ({ url })) })) });

function pagesConfig(base, index) {
  const readings = [
    { match: `^${base}/learn/`, accept: "text/markdown", drop: shipped.pages.readings[0].drop },
    { match: `^${base}/site/(.+)/blob/(.+)$`, address: `${base}/raw/$1/$2` },
    { match: `^${base}/site/.+/tree/`, byHand: true },
    { match: `^${base}/` },
  ];
  return { ...config, pages: { ...compilePages({ ...shipped.pages, requestIntervalMs: 0, readings }), index } };
}

const classesOf = (result) => Object.fromEntries(result.entries.map((entry) => [entry.url.slice(entry.url.indexOf("/", 8)), entry.class]));

test("each page is listed once, with every item that uses it", () => {
  const pages = readItemPages(repositoryRoot, loadConfig().pages);
  const { items } = readJson(path.join(repositoryRoot, "items/index.json"));
  assert.deepEqual(pages.map((page) => page.url), [...new Set(items.flatMap((item) => item.definition_sources.map((source) => source.url)))].sort());
  assert.equal(pages.flatMap((page) => page.items).length, items.flatMap((item) => item.definition_sources).length);
});

test("the shipped readings cover every page, read a file on GitHub from its raw address and leave its folders to a person", () => {
  const { pages } = loadConfig();
  const readingOf = (url) => pages.readings.find((reading) => reading.match.test(url));
  for (const { url } of readItemPages(repositoryRoot, pages)) assert.ok(readingOf(url), url);
  const file = "https://github.com/a/b/blob/main/c/d.json";
  assert.equal(file.replace(readingOf(file).match, readingOf(file).address), "https://raw.githubusercontent.com/a/b/main/c/d.json");
  assert.equal(readingOf("https://github.com/a/b/tree/main/c").byHand, true);
  assert.equal(readingOf("https://learn.microsoft.com/en-us/fabric/x").accept, "text/markdown");
});

test("a pass tells a changed text from changed front matter, and names what it could not read", async () => {
  await withServer(async ({ base, serve, requests, cache }) => {
    const urls = ["/learn/same", "/learn/changed", "/learn/gone", "/learn/broken", "/learn/odd", "/site/a/b/blob/main/file.json", "/site/a/b/tree/main/folder", "/schema.json"].map((url) => base + url);
    const index = write(cache, "items.json", itemsOf(urls, [urls[1]]));
    const settings = pagesConfig(base, index);
    const listed = readItemPages(cache, settings.pages);
    const site = (text) => {
      serve("/learn/same", article("2026-01-01", "same"));
      serve("/learn/changed", article("2026-01-01", text));
      serve("/learn/gone", article("2026-01-01", "here"));
      serve("/learn/broken", article("2026-01-01", "fine"));
      serve("/learn/odd", article("2026-01-01", "odd"));
      serve("/raw/a/b/main/file.json", "{}");
      serve("/schema.json", text);
    };
    site("before");
    const first = await fetchPages(listed, "2026-01-02", settings);
    assert.ok(requests.includes("/raw/a/b/main/file.json"));
    assert.ok(!requests.some((url) => url.includes("/tree/")));
    assert.equal(requests.length, urls.length - 1);
    const recorded = comparePages(listed, first);
    assert.equal(recorded.previous, null);
    assert.deepEqual([recorded.summary.new, recorded.summary["by-hand"]], [7, 1]);
    site("after");
    serve("/learn/same", article("2026-02-02", "same"));
    serve("/learn/gone", { status: 404, body: "missing" });
    serve("/learn/broken", { status: 500, body: "busy" });
    serve("/learn/odd", "<html>not Markdown</html>");
    const second = await fetchPages(listed, "2026-02-03", settings);
    const compared = comparePages(listed, second, first);
    assert.deepEqual(classesOf(compared), {
      "/learn/broken": "unread", "/learn/changed": "changed", "/learn/gone": "missing", "/learn/odd": "unread", "/learn/same": "unchanged",
      "/schema.json": "changed", "/site/a/b/blob/main/file.json": "unchanged", "/site/a/b/tree/main/folder": "by-hand",
    });
    assert.deepEqual(compared.entries.find((entry) => entry.url === urls[1]).items, [1, 2]);
    const detail = (url) => compared.entries.find((entry) => entry.url === url).detail;
    assert.equal(detail(urls[2]), 404);
    assert.match(detail(urls[3]), /returned 500/);
    assert.match(detail(urls[4]), /did not come in the form/);
    site("after");
    const third = await fetchPages(listed, "2026-03-03", settings);
    assert.deepEqual(classesOf(comparePages(listed, third, second))["/learn/broken"], "undated");
    assert.equal(comparePages(listed, { retrieved: "2026-03-03", pages: {} }, second).summary.unread, urls.length);
  });
});

test("fetch, baseline and compare carry the pages, and a baseline of other sources has none", async () => {
  await withServer(async ({ base, serve, cache }) => {
    const url = `${base}/learn/page`;
    const settings = { ...loadConfig(), ...pagesConfig(base, write(cache, "items.json", itemsOf([url]))), planes: {}, sources: [], digests: {} };
    const at = (name) => path.join(cache, name);
    const options = { cache: at("cache") };
    assert.throws(() => requirePages(options.cache, settings.pages.id), /item-definition-pages have not been fetched/);
    serve("/learn/page", article("2026-01-01", "before"));
    const said = [];
    await fetchCommand({ ...options, source: [settings.pages.id] }, settings, (text) => said.push(text));
    assert.match(said.join(""), /^item-definition-pages: 1 pages retrieved/);
    baselineCommand({ ...options, out: at("baseline.json") }, settings);
    assert.equal(Object.keys(readJson(at("baseline.json")).pages.pages).length, 1);
    serve("/learn/page", article("2026-01-01", "after"));
    await fetchCommand(options, settings, () => {});
    compareCommand({ ...options, previous: at("baseline.json"), out: at("result.json"), markdown: at("report.md"), "as-of": "2026-01-01" }, settings, () => {});
    assert.equal(readJson(at("result.json")).pages.summary.changed, 1);
    assert.match(readText(at("report.md")), new RegExp(`\\| changed \\| ${url} \\| 1 \\|`));
  });
  await withTemporary(async (directory) => {
    const settings = { ...config, sources: [{ id: "none" }] };
    assert.throws(() => baselineCommand({ cache: directory, out: path.join(directory, "b.json"), source: [settings.pages.id] }, settings), /have not been fetched/);
    assert.throws(() => baselineCommand({ cache: directory, out: path.join(directory, "b.json"), source: ["none"] }, settings), /Source none has not been fetched/);
  });
});

test("the pages settings are checked", () => {
  const problems = (change) => {
    const copy = structuredClone(shipped);
    change(copy.pages, copy);
    return configurationProblems(copy);
  };
  const general = "pages needs an id that no source has, fields items, id, sources and url, and a whole requestIntervalMs";
  const readings = "pages.readings must be a list whose entries have match and only accept, drop, address or byHand beside it";
  assert.deepEqual(problems((pages, all) => { pages.id = all.sources[0].id; }), [general]);
  assert.deepEqual(problems((pages) => { delete pages.fields.url; }), [general]);
  assert.deepEqual(problems((pages) => { pages.requestIntervalMs = -1; }), [general]);
  for (const reading of [{}, { match: "" }, { match: "a", colour: "b" }, { match: "a", byHand: "yes" }]) assert.deepEqual(problems((pages) => { pages.readings = [reading]; }), [readings]);
  assert.deepEqual(problems((pages) => { pages.readings = []; }), [readings]);
});
