import assert from "node:assert/strict";
import { existsSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { once } from "node:events";
import path from "node:path";
import { test } from "node:test";
import { pageFile, sourceDirectory } from "../lib/cache/layout.mjs";
import { verifiedState } from "../lib/cache/verify.mjs";
import { download } from "../lib/fetch/http.mjs";
import { fetchLearn } from "../lib/fetch/learn.mjs";
import { recordSource, requireSource } from "../lib/fetch/manifest.mjs";
import { readText } from "../lib/files.mjs";
import { readSources } from "../lib/upstream/sources.mjs";
import { config, fixtures, withTemporary } from "./helpers.mjs";

const operationPage = readText(path.join(fixtures, "learn", "widgets-get-widget.md"));
const groupPage = readText(path.join(fixtures, "learn", "widgets.md"));
const toc = { items: [{ href: "widgets", children: [{ href: "widgets/get-widget" }] }, { href: "widgets" }] };

async function withServer(run) {
  const routes = new Map();
  const requests = [];
  const server = createServer((request, response) => {
    requests.push(request.url);
    const queue = routes.get(request.url) ?? [{ status: 404, body: "missing" }];
    const answer = queue.length > 1 ? queue.shift() : queue[0];
    if (answer.destroy) {
      request.socket.destroy();
      return;
    }
    response.writeHead(answer.status, { "content-type": "text/plain" });
    response.end(answer.body);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = `http://127.0.0.1:${server.address().port}`;
  const serve = (url, ...answers) => routes.set(url, answers.map((answer) => (typeof answer === "string" ? { status: 200, body: answer } : answer)));
  try {
    await withTemporary((cache) => run({ base, serve, requests, cache }));
  } finally {
    server.closeAllConnections?.();
    server.close();
  }
}

function learnSource(base) {
  return { id: "learn", plane: "fabric", kind: "learn", format: "learn-markdown", match: "path", toc: `${base}/toc.json`, pageBase: `${base}/rest/`, requestIntervalMs: 0, compare: [] };
}

function serveSite(serve, page = operationPage) {
  serve("/toc.json", JSON.stringify(toc));
  serve("/rest/widgets", groupPage);
  serve("/rest/widgets/get-widget", page);
}

async function fetchInto(cache, source) {
  const state = await fetchLearn(source, cache, "2026-11-14", config);
  recordSource(cache, source.id, state);
  return state;
}

test("the Learn fetch stores the table of contents and every page with its digest", async () => {
  await withServer(async ({ base, serve, cache }) => {
    serveSite(serve);
    const source = learnSource(base);
    const state = await fetchInto(cache, source);
    assert.deepEqual(Object.keys(state.pages), ["widgets", "widgets/get-widget"]);
    assert.equal(state.retrieved, "2026-11-14");
    assert.deepEqual(verifiedState(cache, source, config.fetch), state);
    const { upstreamBySource } = readSources(cache, [source], config);
    assert.deepEqual([...upstreamBySource.get("learn").keys()], ["GET /v1.0/myorg/groups/{}/widgets/{}"]);
    assert.deepEqual(cacheEntries(cache), ["learn", "manifest.json"]);
  });
});

function cacheEntries(directory) {
  return ["learn", "manifest.json", ".learn.partial", ".learn.replaced"].filter((name) => existsSync(path.join(directory, name)));
}

test("server errors and dropped connections are retried within the budget", async () => {
  await withServer(async ({ base, serve, requests }) => {
    serve("/flaky", { status: 503, body: "busy" }, { destroy: true }, "fine");
    assert.equal(await download(`${base}/flaky`, "text/plain", config.fetch), "fine");
    assert.equal(requests.filter((url) => url === "/flaky").length, 3);
    serve("/down", { status: 503, body: "busy" });
    await assert.rejects(download(`${base}/down`, "text/plain", config.fetch), /GET .*\/down returned 503 \(attempt 3 of 3\)/);
    serve("/gone", { status: 404, body: "no" });
    await assert.rejects(download(`${base}/gone`, "text/plain", config.fetch), /returned 404 \(attempt 1 of 3\)/);
    serve("/closed", { destroy: true });
    await assert.rejects(download(`${base}/closed`, "text/plain", config.fetch), /GET .*\/closed failed: .*\(attempt 3 of 3\)/);
  });
});

test("retry decisions follow the exception and minimum status boundaries", async () => {
  await withServer(async ({ base, serve, requests }) => {
    for (const [status, attempts] of [[428, 1], [429, 3], [430, 1], [499, 1], [500, 3], [599, 3], [600, 3]]) {
      const route = `/status-${status}`;
      serve(route, { status, body: "unavailable" });
      await assert.rejects(download(base + route, "text/plain", config.fetch), new RegExp(`returned ${status} \\(attempt ${attempts} of 3\\)`));
      assert.equal(requests.filter((url) => url === route).length, attempts);
    }
  });
});

test("an interrupted fetch leaves the previous pages and manifest in place", async () => {
  await withServer(async ({ base, serve, cache }) => {
    serveSite(serve);
    const source = learnSource(base);
    const before = await fetchInto(cache, source);
    serveSite(serve, operationPage.replace("Returns the widget.", "Returns the new widget."));
    serve("/rest/widgets", { status: 404, body: "no" });
    await assert.rejects(fetchLearn(source, cache, "2026-11-15", config), /returned 404/);
    assert.deepEqual(requireSource(cache, "learn"), before);
    assert.match(readText(pageFile(sourceDirectory(cache, "learn"), "widgets/get-widget")), /Returns the widget\./);
    assert.deepEqual(verifiedState(cache, source, config.fetch), before);
    assert.deepEqual(cacheEntries(cache), ["learn", "manifest.json"]);
  });
});

test("an error page served with status 200 fails the fetch", async () => {
  await withServer(async ({ base, serve, cache }) => {
    serveSite(serve, "<!DOCTYPE html><html><body>Sorry, we are down</body></html>");
    await assert.rejects(fetchLearn(learnSource(base), cache, "2026-11-14", config), /widgets\/get-widget is neither an operation page/);
    assert.deepEqual(cacheEntries(cache), []);
  });
});

test("a table of contents that points outside the page base is refused before any page is fetched", async () => {
  await withServer(async ({ base, serve, requests, cache }) => {
    serve("/toc.json", JSON.stringify({ items: [{ href: "widgets" }, { href: "http://127.0.0.2/stolen" }] }));
    await assert.rejects(fetchLearn(learnSource(base), cache, "2026-11-14", config), /names a scheme or host/);
    serve("/toc.json", JSON.stringify({ items: [{ href: "../../escape" }] }));
    await assert.rejects(fetchLearn(learnSource(base), cache, "2026-11-14", config), /\.\. segment/);
    assert.deepEqual(requests, ["/toc.json", "/toc.json"]);
  });
});

test("a cached page that no longer matches its digest, or a changed table of contents, is refused", async () => {
  await withServer(async ({ base, serve, cache }) => {
    serveSite(serve);
    const source = learnSource(base);
    await fetchInto(cache, source);
    const file = pageFile(sourceDirectory(cache, "learn"), "widgets/get-widget");
    writeFileSync(file, operationPage.replace("GET https", "POST https"));
    assert.throws(() => verifiedState(cache, source, config.fetch), /1 learn page\(s\) .* differ from the digests in the manifest: widgets\/get-widget/);
    await fetchInto(cache, source);
    writeFileSync(path.join(sourceDirectory(cache, "learn"), "toc.json"), JSON.stringify({ items: [{ href: "widgets" }] }));
    assert.throws(() => verifiedState(cache, source, config.fetch), /does not list the pages the manifest records \(not recorded: none; not listed: widgets\/get-widget\)/);
    assert.throws(() => verifiedState(cache, { ...source, toc: `${base}/other.json` }, config.fetch), /was fetched from .*toc.json, but config.json names .*other.json/);
  });
});
