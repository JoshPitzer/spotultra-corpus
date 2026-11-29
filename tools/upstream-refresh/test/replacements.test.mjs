import assert from "node:assert/strict";
import { test } from "node:test";
import { baselineOf, compare, corpusOperation, signature, upstreamRecord } from "./records.mjs";

function candidates(output) {
  return Object.fromEntries(output.replacements.map((entry) => [entry.operation, { corpus: entry.corpus, upstream: entry.upstream.map((candidate) => candidate.upstream) }]));
}

test("a retired beta variant gets its released twin and its unsuffixed namesake", () => {
  const corpus = [
    corpusOperation("1", "GET", "/v1/widgets"),
    corpusOperation("2", "GET", "/v1/widgets?beta=true", { operationId: "Op_1_(beta)" }),
    corpusOperation("10", "GET", "/v1/widgets/{id}/parts", { operationId: "Op_1" }),
  ];
  const upstream = [upstreamRecord("GET", "/v1/widgets"), upstreamRecord("GET", "/v1/widgets/{id}/parts")];
  const output = compare({ corpus, upstream: { specs: upstream }, previous: baselineOf({ specs: [upstreamRecord("GET", "/v1/widgets?beta=true")] }) });
  assert.deepEqual(candidates(output)["fabric/2"].corpus, [
    { target: "fabric/1", reasons: ["released twin: same method and path without the beta or preview flag", "same operation name without the beta or preview suffix"] },
    { target: "fabric/10", reasons: ["same operation name without the beta or preview suffix"] },
  ]);
});

test("a variant is never offered as the replacement of another operation", () => {
  const corpus = [corpusOperation("1", "GET", "/v1/a?preview=true", { operationId: "Op_A_(preview)" }), corpusOperation("2", "GET", "/v1/a", { operationId: "Op_A" })];
  const upstream = [upstreamRecord("GET", "/v1/a?preview=true")];
  const output = compare({ corpus, upstream: { specs: upstream } });
  assert.deepEqual(candidates(output)["fabric/2"].corpus, []);
});

test("a deprecation notice that links a Learn page names the operation published there", () => {
  const learn = { id: "learn", plane: "fabric", kind: "learn", format: "learn-markdown", match: "path", pageBase: "https://learn.example.test/en-us/rest/api/power-bi/", compare: [] };
  const deprecated = { deprecated: true, preview: false, date: null, statement: "This API call is deprecated", links: ["/en-us/rest/api/power-bi/datasets/get-datasources"] };
  const corpus = [corpusOperation("1", "GET", "/v1/old"), corpusOperation("2", "GET", "/v1/datasources")];
  const upstream = [
    upstreamRecord("GET", "/v1/old", { lifecycle: deprecated, evidence: { page: "datasets/old" } }, learn),
    upstreamRecord("GET", "/v1/datasources", { evidence: { page: "datasets/get-datasources" } }, learn),
  ];
  const output = compare({ sources: [learn], corpus, upstream: { learn: upstream } });
  assert.deepEqual(candidates(output)["fabric/1"].corpus, [{ target: "fabric/2", reasons: ["named by the deprecation notice"] }]);
});

test("unmatched upstream operations at the same route or with the same name are upstream candidates", () => {
  const corpus = [corpusOperation("1", "GET", "/v1/items?beta=true", { operationId: "Items_List_(beta)" })];
  const upstream = [upstreamRecord("GET", "/v1/items"), upstreamRecord("GET", "/v1/items/all", { operationId: "Items_List" }), upstreamRecord("GET", "/v2/other", { operationId: "Items_List" })];
  const output = compare({ corpus, upstream: { specs: upstream } });
  assert.deepEqual(candidates(output)["fabric/1"].upstream, ["specs GET /v1/items", "specs GET /v1/items/all"]);
});

test("candidates are ordered by plane and numeric id", () => {
  const corpus = [
    corpusOperation("2", "GET", "/v1/x?beta=true", { operationId: "X_(beta)" }),
    corpusOperation("9", "GET", "/v1/x", { operationId: "Nine" }),
    corpusOperation("10", "GET", "/v1/x/", { operationId: "Ten" }),
  ];
  const upstream = [upstreamRecord("GET", "/v1/x")];
  const output = compare({ corpus, upstream: { specs: upstream } });
  assert.deepEqual(candidates(output)["fabric/2"].corpus.map((candidate) => candidate.target), ["fabric/9", "fabric/10"]);
});

test("live operations only are offered, and an operation is never its own candidate", () => {
  const corpus = [corpusOperation("1", "GET", "/v1/gone", { signature: signature() }), corpusOperation("2", "GET", "/v1/gone?beta=true", { operationId: "Op_1_(beta)" })];
  const output = compare({ corpus, upstream: { specs: [upstreamRecord("GET", "/v1/elsewhere")] } });
  assert.deepEqual(candidates(output), { "fabric/1": { corpus: [], upstream: [] }, "fabric/2": { corpus: [], upstream: [] } });
});
