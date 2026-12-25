import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { readSources } from "../lib/upstream/sources.mjs";
import { readCorpus } from "../lib/corpus/read.mjs";
import { loadConfig } from "../lib/config.mjs";
import { documentSyntax, matching } from "../lib/config/policy.mjs";
import { sha256 } from "../lib/digest.mjs";
import { buildBaseline } from "../lib/output/baseline.mjs";
import { buildResult } from "../lib/output/result.mjs";
import { runComparison } from "../lib/compare/run.mjs";
import { fixtures, withTemporary, write } from "./helpers.mjs";

test("Learn status reflects corpus Swagger changes, normalized contract headers, and effective fetch exclusions", () => withTemporary(async (root) => {
  const raw = JSON.parse(readFileSync(path.join(fixtures, "config.json"), "utf8"));
  const source = { id: "learn", kind: "learn", plane: "fabric", format: "learn-markdown", match: "path", compare: ["responses", "parameters"],
    toc: "https://example.test/toc", pageBase: "https://example.test/rest/", requestIntervalMs: 0 };
  const file = write(root, "settings.json", { ...raw, sources: [source] });
  const page = ["---", "page_kind: operation", "uid: Widgets", "---", "# List", "```http", "GET https://example.test/widgets", "```",
    "## Request Header", "| Name | Required |", "| --- | --- |", "| x-AUDIT | True |", "| X-Extra | False |",
    "## Responses", "| Name | Type |", "| --- | --- |", "| 200 | |"].join("\n");
  write(root, "learn/toc.json", { items: [{ href: "widgets" }] });
  write(root, "learn/pages/widgets.md", page);
  write(root, "manifest.json", { sources: { learn: { kind: "learn", toc: source.toc, retrieved: "2026-01-01", pages: { widgets: sha256(page) } } } });
  write(root, raw.corpus.index, { ids: { fabric: { 1: { path: "spec.json" } } } });
  write(root, path.join("fabric", "1", raw.corpus.contract), { operation: "Widgets", method: "GET", path: "/widgets",
    header_parameters: { members: [{ name: "X-Audit", required: true }, { name: "x-EXTRA", required: false }] } });
  write(root, "spec.json", { paths: { "/widgets": { get: { operationId: "Widgets", [raw.corpus.annotations.id]: "1",
    [raw.corpus.annotations.plane]: "Fabric", parameters: [{ in: "metaheader", name: "X-AUDIT", required: true }], responses: { 200: {}, 201: {} } } } } });
  function compare(previous) {
    const config = loadConfig(file);
    const { states, upstreamBySource, notes } = readSources(root, config.sources, config);
    const corpus = readCorpus(root, config);
    assert.deepEqual(corpus[0].signature.parameters, ["metaheader:x-audit!", "metaheader:x-extra"]);
    const comparison = runComparison({ sources: config.sources, release: config.release, settings: config.comparison, corpus, upstreamBySource, previous, asOf: "2026-01-01" });
    const output = buildResult({ planes: ["fabric"], states, digests: config.digests, previous, asOf: "2026-01-01", acceptedDrops: [], comparison, notes, pages: null });
    assert.deepEqual(output.operations[0].differences.filter((difference) => difference.aspect === "parameters"), []);
    return { baseline: buildBaseline(states, upstreamBySource, config.digests), classification: output.operations[0].class, matches: output.configuration.learn.matchesPrevious };
  }
  const original = { header: documentSyntax.header, status: documentSyntax.swaggerStatus, exclusions: matching.fetchOnly };
  try {
    documentSyntax.header = "metaheader";
    const initial = compare(null);
    const baselineFile = write(root, "previous.json", initial.baseline);
    const bytes = readFileSync(baselineFile, "utf8");
    matching.fetchOnly = [...original.exclusions].reverse();
    const same = compare(JSON.parse(bytes));
    assert.equal(same.matches, true);
    assert.equal(same.classification, "divergent");
    documentSyntax.swaggerStatus = "^200$";
    const changed = compare(JSON.parse(bytes));
    assert.equal(changed.matches, false);
    assert.equal(changed.classification, "unchanged");
    assert.deepEqual(changed.baseline.sources, initial.baseline.sources);
    assert.equal(readFileSync(baselineFile, "utf8"), bytes);
  } finally {
    documentSyntax.header = original.header;
    documentSyntax.swaggerStatus = original.status;
    matching.fetchOnly = original.exclusions;
  }
}));
