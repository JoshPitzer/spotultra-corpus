import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { readCorpus } from "../lib/corpus/read.mjs";
import { renderMarkdown } from "../lib/output/markdown.mjs";
import { config, fixtures, withTemporary, write } from "./helpers.mjs";
import { baselineOf, classes, corpusOperation, result, upstreamRecord } from "./records.mjs";

const live = corpusOperation("1", "GET", "/v1/widgets");
const retired = corpusOperation("2", "GET", "/v1/widgets?beta=true", { operationId: "Op_2_(beta)", retirement: { replacedBy: ["fabric/1"] } });
const previous = baselineOf({ specs: [upstreamRecord("GET", "/v1/widgets")] });

test("a retired operation Microsoft no longer publishes is retired, not removed or unresolved, and is no difference", () => {
  const output = result({ corpus: [live, retired], upstream: { specs: [upstreamRecord("GET", "/v1/widgets")] }, previous });
  assert.deepEqual(classes(output.operations), { 1: "unchanged", 2: "retired" });
  assert.deepEqual(output.operations[1], { ...output.operations[1], class: "retired", replacedBy: ["fabric/1"], republished: false });
  assert.equal(output.operations[1].differences, undefined);
  assert.deepEqual(output.summary.fabric, { new: 0, removed: 0, retired: 1, deprecated: 0, changed: 0, divergent: 0, unresolved: 0, unchanged: 1, excluded: 0 });
  assert.deepEqual(output.replacements, []);
  assert.match(renderMarkdown(output), /## retired \(1\)\n\n\| operation \| operationId \| request \| detail \| evidence \|\n\| --- \| --- \| --- \| --- \| --- \|\n\| fabric\/2 \| Op_2_\(beta\) \| GET \/v1\/widgets \| replaced by fabric\/1 \|  \|\n/);
});

test("the same operation without its marker is removed, as before", () => {
  const withBeta = baselineOf({ specs: [upstreamRecord("GET", "/v1/widgets"), upstreamRecord("GET", "/v1/widgets?beta=true")] });
  const unmarked = { ...retired, retirement: undefined };
  const output = result({ corpus: [live, unmarked], upstream: { specs: [upstreamRecord("GET", "/v1/widgets")] }, previous: withBeta });
  assert.deepEqual(classes(output.operations), { 1: "unchanged", 2: "removed" });
  assert.deepEqual(output.replacements.map((entry) => entry.operation), ["fabric/2"]);
});

test("a retired operation published upstream again stays retired and is flagged", () => {
  const output = result({ corpus: [live, { ...retired, retirement: { replacedBy: [] } }], upstream: { specs: [upstreamRecord("GET", "/v1/widgets"), upstreamRecord("GET", "/v1/widgets?beta=true")] }, previous });
  assert.equal(output.operations[1].class, "retired");
  assert.equal(output.operations[1].republished, true);
  assert.equal(output.operations[1].upstream.pathKey, "/v1/widgets?beta=true");
  assert.deepEqual(output.new, []);
  assert.match(renderMarkdown(output), /\| fabric\/2 \| Op_2_\(beta\) \| GET \/v1\/widgets \| no replacement; published upstream again \| https:\/\/example\.test\/v1\/widgets\?beta=true \|/);
});

test("the corpus reader takes the replacements of a retired operation from its index marker", async () => {
  await withTemporary((directory) => {
    const files = ["specs/widgets.json", "fabric/1/operation-contract/operation-contract.json", "fabric/2/operation-contract/operation-contract.json"];
    for (const file of files) write(directory, file, readFileSync(path.join(fixtures, "corpus", file), "utf8"));
    const index = JSON.parse(readFileSync(path.join(fixtures, "corpus", "index.json"), "utf8"));
    index.ids.fabric["2"].retired = { removed_on: null, evidence: "Gone.", replaced_by: [{ operation: "fabric/1", when: "always" }] };
    write(directory, "index.json", index);
    const operations = readCorpus(directory, config);
    assert.equal(operations[0].retirement, undefined);
    assert.deepEqual(operations[1].retirement, { replacedBy: ["fabric/1"] });
  });
});
