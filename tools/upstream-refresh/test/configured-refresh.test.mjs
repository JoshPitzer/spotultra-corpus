import assert from "node:assert/strict";
import { syncBuiltinESMExports } from "node:module";
import childProcess from "node:child_process";
import timers from "node:timers/promises";
import path from "node:path";
import test from "node:test";
import { display, transport, documentSyntax, matching } from "../lib/config/policy.mjs";
import { checkoutProblems } from "../lib/cache/git.mjs";
import { verifiedState } from "../lib/cache/verify.mjs";
import { download } from "../lib/fetch/http.mjs";
import { runGit } from "../lib/git.mjs";
import { comparePages } from "../lib/compare/pages.mjs";
import { discriminators } from "../lib/compare/keys.mjs";
import { configurationDigests } from "../lib/config/digest.mjs";
import { stateSummary } from "../lib/output/inputs.mjs";
import { renderMarkdown } from "../lib/output/markdown.mjs";
import { loadConfig } from "../lib/config.mjs";
import { config, fixtures, withTemporary, write } from "./helpers.mjs";
import { readJson, readText } from "../lib/files.mjs";
import { parseLearnPage } from "../lib/upstream/learn.mjs";
import { lifecycleOf } from "../lib/upstream/lifecycle.mjs";
import { swaggerOperations } from "../lib/upstream/swagger.mjs";
import { swaggerSignature } from "../lib/upstream/signature.mjs";
import { documentEndpoints } from "../lib/upstream/endpoint-docs.mjs";

function change(t, object, key, value) {
  const original = object[key];
  object[key] = value;
  t.after(() => { object[key] = original; });
}

test("both cache diagnostics apply the path display limit at its boundary", async (t) => {
  const names = [];
  const original = childProcess.execFileSync;
  childProcess.execFileSync = (_file, args) => args[0] === "status" ? names.join("\0") : args.includes("--bool") ? "false" : "fixture";
  syncBuiltinESMExports();
  t.after(() => { childProcess.execFileSync = original; syncBuiltinESMExports(); });
  await withTemporary(async (cache) => {
    const source = { id: "learn", kind: "learn", toc: "toc", pageBase: "https://example.test/" };
    for (const count of [4, 5, 6]) {
      names.push(...Array.from({ length: count - names.length }, (_, index) => "page-" + (names.length + index)));
      write(cache, "learn/toc.json", { items: names.map((href) => ({ href })) });
      write(cache, "manifest.json", { sources: { learn: { ...source, pages: Object.fromEntries(names.map((href) => [href, "hash"])) } } });
      const check = (limit) => {
        const [dirty] = checkoutProblems({ repository: "fixture" }, cache);
        assert.ok(dirty.endsWith(names.slice(0, limit).join("; ")));
        assert.throws(() => verifiedState(cache, source, {}), (error) => error.message.includes(names.slice(0, limit).join(", ") + (count > limit ? " and " + (count - limit) + " more" : "")));
      };
      check(5);
      change(t, display, "cachePaths", 2);
      check(2);
      display.cachePaths = 5;
    }
  });
});

test("transport uses the configured Git buffer and retry schedule", async (t) => {
  const calls = [];
  const originalExec = childProcess.execFileSync;
  const originalDelay = timers.setTimeout;
  const originalFetch = globalThis.fetch;
  childProcess.execFileSync = (_git, _args, options) => options;
  timers.setTimeout = async (ms) => { calls.push(ms); };
  syncBuiltinESMExports();
  t.after(() => {
    childProcess.execFileSync = originalExec;
    timers.setTimeout = originalDelay;
    globalThis.fetch = originalFetch;
    syncBuiltinESMExports();
  });
  assert.equal(runGit([], {}).maxBuffer, 256 * 1024 * 1024);
  change(t, transport, "gitMaxBuffer", 12345);
  const options = runGit([], { timeoutMs: 123, offline: true });
  assert.equal(options.maxBuffer, 12345);
  assert.equal(options.timeout, 123);
  assert.equal(options.env.GIT_NO_LAZY_FETCH, "1");
  change(t, transport, "backoffFactor", 3);
  let attempts = 0;
  globalThis.fetch = async () => new Response("fixture", { status: ++attempts === 3 ? 200 : 503 });
  assert.equal(await download("https://example.test", "text/plain", { requestTimeoutMs: 5000, retries: 3, backoffMs: 7 }), "fixture");
  assert.deepEqual(calls, [21, 63]);
  globalThis.fetch = async () => new Response("", { status: 404 });
  await assert.rejects(download("https://example.test", "text/plain", { requestTimeoutMs: 5000, retries: 3, backoffMs: 7 }), /attempt 1 of 3/);
  assert.deepEqual(calls, [21, 63]);
});

test("rendering a shortened digest preserves its stored value", (t) => {
  const source = stateSummary({ kind: "learn", toc: "toc", retrieved: "today", pages: { a: "value" } });
  const result = { pages: comparePages([], { retrieved: "2026-01-01", pages: {} }), inputs: { sources: { learn: source } }, operations: [], summary: {}, asOf: "today", new: [], replacements: [] };
  assert.ok(renderMarkdown(result).includes("digest " + source.digest.slice(0, 12) + ")"));
  change(t, display, "digestCharacters", 5);
  assert.ok(renderMarkdown(result).includes("digest " + source.digest.slice(0, 5) + ")"));
  assert.equal(source.digest.length, 64);
});

test("configured parser and matching choices affect observations and comparison digests", (t) => {
  const format = config.formats["learn-markdown"];
  const fixture = readText(path.join(fixtures, "learn/widgets-get-widget.md"));
  const original = parseLearnPage(fixture, "page", config.lifecycle, format);
  const raw = readJson(new URL("../config.json", import.meta.url));
  const before = configurationDigests(raw);
  const altered = fixture.replaceAll("page_kind:", "fixture_kind:").replaceAll("| Name |", "| Field |").replace("GET https://", "OPTIONS https://");
  change(t, documentSyntax.fields, "kind", "fixture_kind");
  change(t, documentSyntax.columns, "name", "Field");
  change(t, documentSyntax, "methods", [...documentSyntax.methods, "OPTIONS"]);
  const parsed = parseLearnPage(altered, "page", config.lifecycle, format);
  assert.equal(parsed.method, "OPTIONS");
  assert.deepEqual(parsed.signature, original.signature);
  assert.deepEqual(parsed.evidence, original.evidence);
  assert.equal(documentEndpoints("OPTIONS https://example.test/example", "doc", { "https://example.test": "" })[0].method, "OPTIONS");
  change(t, matching, "ignoredQueryPrefix", "_skip");
  assert.deepEqual(discriminators("/x?_skip=a&_overload=b"), ["_overload=b"]);
  assert.notDeepEqual(configurationDigests(raw), before);
  const shipped = loadConfig();
  assert.deepEqual(shipped.release.switches, ["beta", "preview"]);
});

test("Swagger and document methods retain their distinct scope, with configured parameter locations and lifecycle dates", (t) => {
  const api = { basePath: "/v1", paths: { "/widgets": { options: { operationId: "Options", parameters: [
    { in: "fixtureHeader", name: "X-Example", required: true },
    { in: "fixtureBody", name: "body", schema: { type: "object", properties: { input: {} } } },
    { in: "fixtureForm", name: "upload" },
  ], responses: { 200: { schema: { type: "array" } } } } } } };
  const resolver = { load: () => api, resolve: (node, file) => ({ node, file }), tryResolve: (node, file) => ({ node, file }) };
  const [entry] = swaggerOperations("fixture", resolver);
  assert.equal(entry.method, "OPTIONS");
  assert.deepEqual(documentEndpoints("OPTIONS <Base>/widgets", "doc", { "<Base>": "/v1" }), []);
  for (const [field, value] of Object.entries({ header: "fixtureHeader", body: "fixtureBody", form: "fixtureForm" })) change(t, documentSyntax, field, value);
  const signature = swaggerSignature(entry, resolver, config.formats.swagger);
  assert.deepEqual(signature.parameters, ["fixtureHeader:x-example!"]);
  assert.deepEqual(signature.body, ["input", "upload"]);
  assert.deepEqual(signature.responses, { 200: ["$root:array"] });
  const months = [...documentSyntax.months];
  months[2] = "Mars";
  change(t, documentSyntax, "months", months);
  const rules = { ...config.lifecycle, date: /(Mars) (\d+), (\d+)/, deprecation: [/deprecated/], notice: [] };
  assert.equal(lifecycleOf({ text: "deprecated Mars 9, 2026" }, rules).date, "2026-03-09");
});
