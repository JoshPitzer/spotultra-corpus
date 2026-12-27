import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { baselineCommand } from "../lib/commands/baseline.mjs";
import { compareCommand } from "../lib/commands/compare.mjs";
import { fetchCommand } from "../lib/commands/fetch.mjs";
import { loadConfig } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { git, isolateGit, upstreamRepository } from "./git-fixture.mjs";
import { withTemporary, write } from "./helpers.mjs";

function configFor(bare, directory) {
  const shipped = loadConfig();
  const source = { id: "specs", plane: "fabric", kind: "git", format: "swagger", match: "path-with-query", repository: bare, ref: "main", location: "https://example.test/{commit}/{file}", files: { glob: "*/swagger.json" }, compare: ["parameters", "body", "responses"] };
  const index = write(directory, "items.json", { items: [] });
  return { ...shipped, pages: { ...shipped.pages, index }, fetch: { ...shipped.fetch, gitTimeoutMs: 60000 }, sources: [source], digests: { specs: "digest-now" } };
}

test("fetch, baseline and compare run end to end, and a mass removal needs --accept-drop", async () => {
  await withTemporary(async (directory) => {
    isolateGit(directory);
    const { bare, first } = upstreamRepository(directory);
    const config = configFor(bare, directory);
    const cache = path.join(directory, "cache");
    let written = "";
    const say = (text) => {
      written += text;
    };
    await fetchCommand({ cache }, config, say);
    assert.match(written, /^specs: [0-9a-f]{40}\nitem-definition-pages: 0 pages retrieved \d{4}-\d{2}-\d{2}\n$/);
    const previous = path.join(directory, "previous.json");
    baselineCommand({ cache, out: previous }, config);
    assert.deepEqual(Object.keys(readJson(previous).sources.specs.operations), ["GET /v1/gadgets", "GET /v1/widgets"]);
    assert.deepEqual(readJson(previous).configuration, { specs: "digest-now" });
    await fetchCommand({ cache, ref: [`specs=${first}`] }, config, say);
    assert.equal(git(path.join(cache, "specs"), ["rev-parse", "HEAD"]), first);
    const out = path.join(directory, "comparison.json");
    const markdown = path.join(directory, "comparison.md");
    assert.throws(() => compareCommand({ cache, previous, out, markdown }, { ...config, comparison: { ...config.comparison, maximumDropShare: 0.25 } }, write), /fell by more than 25% since the previous baseline \(specs from 2 to 1\).*--accept-drop <source>/);
    compareCommand({ cache, previous, out, markdown, "accept-drop": ["specs"], "as-of": "2026-12-01" }, { ...config, comparison: { ...config.comparison, maximumDropShare: 0.25 } }, say);
    const result = readJson(out);
    assert.equal(result.asOf, "2026-12-01");
    assert.deepEqual(result.inputs.acceptedDrops, [{ source: "specs", previous: 2, current: 1 }]);
    assert.deepEqual(result.configuration.specs, { digest: "digest-now", previous: "digest-now", matchesPrevious: true });
    assert.deepEqual(result.new.map((record) => record.key), ["GET /v1/widgets"]);
    assert.equal(result.new[0].previouslyPublished, true);
    assert.match(readJson(out).inputs.previous.file, /previous\.json$/);
  });
});

test("fetch refuses a --ref for a source it is not fetching", async () => {
  await withTemporary(async (directory) => {
    const config = configFor(path.join(directory, "none.git"), directory);
    const second = { ...config.sources[0], id: "other" };
    await assert.rejects(fetchCommand({ cache: path.join(directory, "cache"), source: ["specs"], ref: ["other=main"] }, { ...config, sources: [config.sources[0], second] }, () => {}), /--ref names other, which is not being fetched/);
  });
});
