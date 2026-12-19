import assert from "node:assert/strict";
import { test } from "node:test";
import { renderMarkdown } from "../lib/output/markdown.mjs";
import { baselineOf, classes, compare, corpusOperation, result, signature, upstreamRecord } from "./records.mjs";

const corpus = [
  corpusOperation("1", "GET", "/v1/widgets"),
  corpusOperation("2", "GET", "/v1/widgets?beta=true", { operationId: "Op_1_(beta)", lifecycle: { deprecated: false, preview: true } }),
  corpusOperation("3", "POST", "/v1/widgets"),
  corpusOperation("4", "GET", "/v1/gadgets"),
  corpusOperation("5", "GET", "/v1/legacy"),
  corpusOperation("6", "GET", "/v1/orphan"),
  corpusOperation("7", "GET", "/v1/domains?preview=false", { signature: signature({ parameters: ["query:preview!"] }) }),
  corpusOperation("8", "GET", "/v1/errors", { signature: signature({ responses: { 200: ["value"], 429: ["message"] } }) }),
];

const current = [
  upstreamRecord("GET", "/v1/widgets"),
  upstreamRecord("POST", "/v1/widgets", { signature: signature({ body: ["colour"] }) }),
  upstreamRecord("GET", "/v1/gadgets", { signature: signature({ parameters: ["query:filter"] }) }),
  upstreamRecord("GET", "/v1/legacy", { lifecycle: { deprecated: true, preview: false, date: "2026-08-31", statement: "This API is deprecated", links: [] } }),
  upstreamRecord("GET", "/v1/domains"),
  upstreamRecord("GET", "/v1/errors", { signature: signature({ responses: { 200: ["value"], 429: ["message", "parameters"] } }) }),
  upstreamRecord("GET", "/v1/sprockets"),
  upstreamRecord("GET", "/v1/old"),
];

const earlier = [
  upstreamRecord("GET", "/v1/widgets"),
  upstreamRecord("GET", "/v1/widgets?beta=true"),
  upstreamRecord("POST", "/v1/widgets"),
  upstreamRecord("GET", "/v1/gadgets", { signature: signature({ parameters: ["query:filter"] }) }),
  upstreamRecord("GET", "/v1/old"),
];

const previous = baselineOf({ specs: earlier });

function standard() {
  return result({ corpus, upstream: { specs: current }, previous });
}

test("every corpus operation and every unmatched upstream operation is classified", () => {
  const output = standard();
  assert.deepEqual(classes(output.operations), { 1: "unchanged", 2: "removed", 3: "changed", 4: "divergent", 5: "deprecated", 6: "unresolved", 7: "changed", 8: "unchanged" });
  assert.deepEqual(output.new.map((record) => [record.key, record.previouslyPublished]), [["GET /v1/old", true], ["GET /v1/sprockets", false]]);
  assert.deepEqual(output.summary.fabric, { new: 2, removed: 1, retired: 0, deprecated: 1, changed: 2, divergent: 1, unresolved: 1, unchanged: 2, excluded: 0 });
});

test("details explain each class", () => {
  const byId = Object.fromEntries(standard().operations.map((record) => [record.id, record]));
  assert.deepEqual(byId[3].differences, [{ aspect: "body", added: ["colour"], removed: [] }]);
  assert.equal(byId[7].matchedBy, "released-route");
  assert.deepEqual(byId[7].releaseSwitch, { corpus: "preview=false", upstream: null });
  assert.deepEqual(byId[7].differences, [{ aspect: "parameters", added: [], removed: ["query:preview!"] }]);
  assert.deepEqual(byId[8].errorDifferences, [{ aspect: "errors.429", added: ["parameters"], removed: [] }]);
  assert.deepEqual(byId[5].deprecation, { date: "2026-08-31", datePassed: true, statement: "This API is deprecated", links: [] });
  assert.equal(byId[2].previouslyPublished, true);
  assert.equal(byId[2].previousMatchedBy, "key");
});

test("a released operation that gains a =false switch upstream stays matched, in both directions", () => {
  const operations = [corpusOperation("1", "GET", "/v1/items"), corpusOperation("2", "GET", "/v1/things?beta=false")];
  const upstream = [upstreamRecord("GET", "/v1/items?preview=false"), upstreamRecord("GET", "/v1/things")];
  const output = result({ corpus: operations, upstream: { specs: upstream }, previous: baselineOf({ specs: [upstreamRecord("GET", "/v1/items"), upstreamRecord("GET", "/v1/things?beta=false")] }) });
  assert.deepEqual(classes(output.operations), { 1: "unchanged", 2: "unchanged" });
  assert.deepEqual(output.operations.map((record) => [record.key, record.matchedBy, record.releaseSwitch]), [
    ["GET /v1/items?preview=false", "released-route", { corpus: null, upstream: "preview=false" }],
    ["GET /v1/things", "released-route", { corpus: "beta=false", upstream: null }],
  ]);
  assert.deepEqual(output.new, []);
});

test("the released-route rule never pairs a variant, two different switches or other query values", () => {
  const operations = [corpusOperation("1", "GET", "/v1/a"), corpusOperation("2", "GET", "/v1/b?beta=false"), corpusOperation("3", "GET", "/v1/c?comp=list")];
  const upstream = [upstreamRecord("GET", "/v1/a?preview=true"), upstreamRecord("GET", "/v1/b?preview=false"), upstreamRecord("GET", "/v1/c?comp=meta&preview=false")];
  const output = result({ corpus: operations, upstream: { specs: upstream } });
  assert.deepEqual(classes(output.operations), { 1: "removed", 2: "removed", 3: "removed" });
  assert.equal(output.new.length, 3);
});

test("when two upstream routes could be the released twin, the first in code-unit order wins", () => {
  const upstream = [upstreamRecord("GET", "/v1/a?preview=false"), upstreamRecord("GET", "/v1/a?beta=false")];
  const [record] = result({ corpus: [corpusOperation("1", "GET", "/v1/a")], upstream: { specs: upstream } }).operations;
  assert.equal(record.key, "GET /v1/a?beta=false");
});

test("a removed operation that the previous baseline matched by released route is removed, not unresolved", () => {
  const operations = [corpusOperation("1", "GET", "/v1/gone?preview=false"), corpusOperation("2", "GET", "/v1/lost")];
  const before = baselineOf({ specs: [upstreamRecord("GET", "/v1/gone"), upstreamRecord("GET", "/v1/lost?beta=false")] });
  const output = result({ corpus: operations, upstream: { specs: [upstreamRecord("GET", "/v1/other")] }, previous: before });
  assert.deepEqual(classes(output.operations), { 1: "removed", 2: "removed" });
  assert.deepEqual(output.operations.map((record) => record.previousMatchedBy), ["released-route", "released-route"]);
});

test("a change is dated against the previous record even when the upstream key gained a switch", () => {
  const operation = corpusOperation("1", "GET", "/v1/a", { signature: signature({ body: ["x"] }) });
  const before = baselineOf({ specs: [upstreamRecord("GET", "/v1/a")] });
  const [record] = result({ corpus: [operation], upstream: { specs: [upstreamRecord("GET", "/v1/a?preview=false")] }, previous: before }).operations;
  assert.equal(record.class, "divergent");
  assert.deepEqual(record.upstreamChanges, []);
});

test("a change to a polymorphic subtype member is seen, a pre-existing one is divergent", () => {
  const operation = corpusOperation("1", "POST", "/v1/connections", { signature: signature({ body: ["connectivityType!"], subtypes: { body: ["Cloud.gatewayId"], responses: {} } }) });
  const changed = upstreamRecord("POST", "/v1/connections", { signature: signature({ body: ["connectivityType!"], subtypes: { body: ["Cloud.gatewayId!"], responses: {} } }) });
  const unchangedBefore = baselineOf({ specs: [{ ...changed }] });
  const unchangedThen = baselineOf({ specs: [upstreamRecord("POST", "/v1/connections", { signature: signature({ body: ["connectivityType!"], subtypes: { body: ["Cloud.gatewayId"], responses: {} } }) })] });
  const [fresh] = result({ corpus: [operation], upstream: { specs: [changed] }, previous: unchangedThen }).operations;
  assert.equal(fresh.class, "changed");
  assert.deepEqual(fresh.differences, [{ aspect: "body.subtypes", added: ["Cloud.gatewayId!"], removed: ["Cloud.gatewayId"] }]);
  assert.equal(result({ corpus: [operation], upstream: { specs: [changed] }, previous: unchangedBefore }).operations[0].class, "divergent");
});

test("a subtype difference cannot be dated against a baseline that did not record subtypes, so it counts as changed", () => {
  const operation = corpusOperation("1", "POST", "/v1/connections", { signature: signature({ subtypes: { body: ["Cloud.gatewayId"], responses: {} } }) });
  const now = upstreamRecord("POST", "/v1/connections", { signature: signature({ subtypes: { body: [], responses: {} } }) });
  const { parameters, body, responses, longRunning } = now.signature;
  const before = baselineOf({ specs: [{ ...now, signature: { parameters, body, responses, longRunning } }] });
  assert.equal(result({ corpus: [operation], upstream: { specs: [now] }, previous: before }).operations[0].class, "changed");
});

test("an ambiguous deprecation notice is surfaced as a difference, not as a deprecation", () => {
  const notice = { date: "2026-03-31", statement: "## Deprecation Notice Starting March 31, 2026, the default changes.", links: [] };
  const upstream = [upstreamRecord("GET", "/v1/a", { lifecycle: { deprecated: false, preview: false, notice } })];
  const fresh = result({ corpus: [corpusOperation("1", "GET", "/v1/a")], upstream: { specs: upstream }, previous: baselineOf({ specs: [upstreamRecord("GET", "/v1/a")] }) }).operations[0];
  assert.equal(fresh.class, "changed");
  assert.deepEqual(fresh.differences, [{ aspect: "notice", corpus: null, upstream: notice.statement }]);
  const known = result({ corpus: [corpusOperation("1", "GET", "/v1/a")], upstream: { specs: upstream }, previous: baselineOf({ specs: upstream }) }).operations[0];
  assert.equal(known.class, "divergent");
});

test("Learn differences are dated by updated_at when there is no previous record", () => {
  const learn = { id: "learn", plane: "fabric", kind: "learn", format: "learn-markdown", match: "path", pageBase: "https://example.test/rest/", compare: ["body"] };
  const operation = corpusOperation("1", "GET", "/v1/a", { signature: signature({ body: ["old"] }) });
  const page = (updated) => upstreamRecord("GET", "/v1/a", { signature: signature({ body: ["new"] }), evidence: { page: "a", updated } }, learn);
  const classOf = (updated) => compare({ sources: [learn], corpus: [operation], upstream: { learn: [page(updated)] } }).classified[0].class;
  assert.equal(classOf("2026-08-01T00:00:00.0000000Z"), "divergent");
  assert.equal(classOf("2026-09-01T00:00:00.0000000Z"), "changed");
  assert.equal(classOf("2026-08-02T00:00:00.0000000Z"), "changed");
  assert.equal(classOf(null), "changed");
});

test("operation-id sources match by operation id and derived operations by their donor, checking presence only", () => {
  const storage = { id: "storage", plane: "fabric", kind: "git", format: "swagger", match: "operation-id", derived: { OneLake_HeadBlob: "Blob_GetProperties" }, compare: ["method", "body"] };
  const operations = [
    corpusOperation("1", "GET", "/{a}/{b}", { operationId: "Blob_Download" }),
    corpusOperation("2", "HEAD", "/{a}/{b}?comp=meta", { operationId: "OneLake_HeadBlob", signature: signature({ body: ["x"] }) }),
    corpusOperation("3", "PUT", "/{a}", { operationId: "Container_Create" }),
  ];
  const upstream = [
    upstreamRecord("PUT", "/{container}/{blob}", { operationId: "Blob_Download" }, storage),
    upstreamRecord("HEAD", "/{container}/{blob}", { operationId: "Blob_GetProperties" }, storage),
  ];
  const output = compare({ sources: [storage], corpus: operations, upstream: { storage: upstream } });
  assert.deepEqual(classes(output.classified), { 1: "changed", 2: "unchanged", 3: "removed" });
  assert.deepEqual(output.classified[0].differences, [{ aspect: "method", corpus: "GET", upstream: "PUT" }]);
  assert.equal(output.classified[1].derivedFrom, "Blob_GetProperties");
  assert.equal(output.classified[1].key, "Blob_GetProperties");
});

test("Markdown table cells escape backslashes and pipes together and flatten newlines", () => {
  const output = standard();
  output.new[0].operationId = String.raw`a\b|c\|d` + "\ne";
  assert.ok(renderMarkdown(output).includes(String.raw`| a\\b\|c\\\|d e |`));
});

test("duplicate upstream keys are carried into the result and the report", () => {
  const duplicate = { file: "y/swagger.json", url: "https://example.test/y" };
  const upstream = [upstreamRecord("GET", "/v1/a", { duplicates: [duplicate] }), upstreamRecord("GET", "/v1/b", { duplicates: [duplicate] })];
  const output = result({ corpus: [corpusOperation("1", "GET", "/v1/a")], upstream: { specs: upstream } });
  assert.deepEqual(output.operations[0].upstream.duplicates, [duplicate]);
  assert.deepEqual(output.new[0].duplicates, [duplicate]);
  const markdown = renderMarkdown(output);
  assert.match(markdown, /## Duplicate upstream keys \(2\)/);
  assert.match(markdown, /1 duplicate\(s\)/);
});

test("the result states whether the configuration matches the previous baseline", () => {
  const options = { corpus: [corpusOperation("1", "GET", "/v1/a")], upstream: { specs: [upstreamRecord("GET", "/v1/a")] } };
  const same = result({ ...options, previous: baselineOf({ specs: [] }, { specs: "digest-now" }) });
  assert.deepEqual(same.configuration, { specs: { digest: "digest-now", previous: "digest-now", matchesPrevious: true } });
  assert.match(renderMarkdown(same), /matches the previous baseline for every source/);
  const other = result({ ...options, previous: baselineOf({ specs: [] }, { specs: "digest-then" }) });
  assert.equal(other.configuration.specs.matchesPrevious, false);
  assert.match(renderMarkdown(other), /differs from the previous baseline for specs/);
  const old = result({ ...options, previous: baselineOf({ specs: [] }) });
  assert.deepEqual(old.configuration.specs, { digest: "digest-now", previous: null, matchesPrevious: null });
  assert.match(renderMarkdown(old), /cannot be checked against the previous baseline for specs, which records no configuration digest/);
  assert.deepEqual(result(options).configuration, { specs: { digest: "digest-now", previous: null, matchesPrevious: null } });
});

test("accepted drops are stated in the result and the report", () => {
  const drop = { source: "specs", previous: 10, current: 2 };
  const output = result({ corpus: [], upstream: { specs: [upstreamRecord("GET", "/v1/a")] } }, { acceptedDrops: [drop] });
  assert.deepEqual(output.inputs.acceptedDrops, [drop]);
  assert.match(renderMarkdown(output), /Accepted drop: specs went from 10 to 2 operations/);
});

test("the same inputs give byte-identical output", () => {
  assert.equal(JSON.stringify(standard()), JSON.stringify(standard()));
  assert.equal(renderMarkdown(standard()), renderMarkdown(standard()));
});

test("without a previous baseline nothing can be dated", () => {
  const output = result({ corpus, upstream: { specs: current } });
  assert.equal(output.operations.find((record) => record.id === "6").class, "removed");
  assert.equal(output.operations.find((record) => record.id === "4").class, "changed");
  assert.deepEqual(output.new.map((record) => record.previouslyPublished), [null, null]);
});
