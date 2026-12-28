import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { codes, HOST, fixture } from "./support/fixture.mjs";

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const base = "/v1/workspaces/{workspaceId}/widgets";
const SIZE = "response:value[].size";
const WIDGET = "path_parameters:widgetId";

function addOperation(parts, id, operation, path, extra) {
  const names = [...path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
  parts.contracts[id] = { document: "operation-contract", plane: "Fabric", spotultra_id: id, operation, host: HOST, method: "POST", path, path_parameters: { members: names.map((name) => ({ ...uuid(name), required: true })) }, ...extra };
  parts.spec.paths[path] = { post: { "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric", parameters: [] } };
}

function addStart(parts, read) {
  addOperation(parts, "43", "Start Widget", "/v1/workspaces/{workspaceId}/widgetStarts", { response: { variants: [{ status: 202, lifecycle: { kind: "accepted_with_reconciliation_read", read: { plane: "Fabric", spotultra_id: "2", ...read } } }] } });
}

function withCreates(parts, { rule, records = [{ size: "Small" }, { size: "Large" }] } = {}) {
  const made = { response: { variants: [{ status: 201, members: [uuid("id"), { name: "size", type: "string", enum_ref: 1 }] }] } };
  addOperation(parts, "40", "Create Small Widget", `${base}/createSmall`, made);
  addOperation(parts, "41", "Create Large Widget", `${base}/createLarge`, made);
  addOperation(parts, "42", "Polish Widget", `${base}/{widgetId}/polish`, { response: { variants: [{ status: 200, members: [] }] } });
  parts.rulings.handovers.push({
    id: "H-TEST-SIZES", collection: `${HOST}|${base.replace("{workspaceId}", "{}")}`,
    handed_over_by: ["fabric/40", "fabric/41"].map((operation, index) => ({ operation, returns: "response:id", ...(records[index] ? { record: records[index] } : {}) })),
    reason: "The fixture's sized creates each return a widget of one size.",
  });
  if (rule) parts.rulings.record_rules.push({ id: "RR-TEST-SIZE", operation: "fabric/42", member: WIDGET, reason: "The fixture's polish takes widgets of some sizes only.", ...rule });
}

function build(t, change) {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  const result = corpus.run("build");
  return { result, input: () => JSON.parse(readFileSync(corpus.derived("42"), "utf8")).members.find((member) => member.member === WIDGET) };
}

function derivedInput(t, change) {
  const { result, input } = build(t, change);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  return input();
}

function run(t, options) {
  const { result, input } = build(t, (parts) => withCreates(parts, options));
  const entries = () => input().source.handed_over_by;
  return { result, entries, producers: () => entries().map((entry) => entry.operation).sort() };
}

test("an input without record rules is offered every producer, and the ruled record is not published", (t) => {
  const { result, entries, producers } = run(t);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.deepEqual(producers(), ["fabric/4", "fabric/40", "fabric/41"]);
  assert.ok(entries().every((entry) => !Object.hasOwn(entry, "record")));
});

test("a producer whose record the input does not take is left out, and one whose record is not stated stays", (t) => {
  for (const rule of [{ requires: [{ member: SIZE, values: ["Large"] }] }, { excludes: [{ member: SIZE, values: ["Small"] }] }]) {
    const { result, producers } = run(t, { rule });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.deepEqual(producers(), ["fabric/4", "fabric/41"]);
  }
});

test("a ruled record names a value the producer can return, on every entry of its ruling", (t) => {
  assert.deepEqual(codes(run(t, { records: [{ size: "Huge" }, { size: "Large" }] }).result), ["handover_record_unknown"]);
  const partial = run(t, { records: [{ size: "Small" }] }).result;
  assert.equal(partial.status, 2);
  assert.match(partial.stdout + partial.stderr, /handover_record_invalid/u);
});

test("a producer the record rules leave out fails the check if it is offered", async (t) => {
  const corpus = fixture({ change: (parts) => withCreates(parts, { rule: { requires: [{ member: SIZE, values: ["Large"] }] } }) });
  t.after(corpus.remove);
  const [{ loadManifest }, { loadCorpus }, { loadRulings }, { derive }, { check }, { loadSourceSpecs }, { MANIFEST_FILE, publishedRulesName }] = await Promise.all(
    ["manifest.mjs", "corpus.mjs", "rulings.mjs", "derive.mjs", "validation.mjs", "source-specs.mjs", "settings.mjs"].map((name) => import(new URL(name, new URL("../derive-value-sources/", import.meta.url)))));
  const manifest = loadManifest(MANIFEST_FILE);
  const loaded = loadCorpus(corpus.root);
  const rulings = loadRulings(corpus.file("tools", "rulings", "value-source-rulings.json"), manifest.vocabularies.kind);
  const documents = derive(loaded, rulings, loadSourceSpecs(corpus.file("tools", "sources", "authoring"), loaded), publishedRulesName(manifest));
  assert.deepEqual(check(loaded, rulings, documents, manifest), []);
  const offered = documents.get("fabric/42").members.find((member) => member.member === WIDGET).source.handed_over_by;
  offered.push({ ...offered.find((entry) => entry.operation === "fabric/41"), operation: "fabric/40" });
  assert.deepEqual(check(loaded, rulings, documents, manifest).map((failure) => [failure.op, failure.code, failure.detail]), [["fabric/42", "handover_record_refused", { operation: "fabric/40" }]]);
});

test("a start hands over the identity its declared Location carries, also when a response header states it, and not one it only takes from its answer's body", (t) => {
  const target = { kind: "response_location", header: "Location" };
  const scope = { from: "path:workspaceId", to: "path:workspaceId" };
  const offered = (read) => derivedInput(t, (parts) => { withCreates(parts); addStart(parts, read); }).source.handed_over_by.filter((entry) => entry.operation === "fabric/43");
  const handed = [{ operation: "fabric/43", returns: "header:Location", context: [{ input: "path_parameters:workspaceId", from_producer: "path_parameters:workspaceId" }] }];
  assert.deepEqual(offered({ target, bindings: [scope] }), handed);
  assert.deepEqual(offered({ target, bindings: [scope, { from: "response_header:x-widget-id", to: "path:widgetId" }] }), handed);
  assert.deepEqual(offered({ bindings: [scope, { from: "response:id", to: "path:widgetId" }] }), []);
});

test("a start followed to its end is not offered to an input that takes no record in the state it ends in", (t) => {
  const read = { target: { kind: "response_location", header: "Location" }, bindings: [{ from: "path:workspaceId", to: "path:workspaceId" }],
    completion: { path: "response:size", pending_values: [], succeeded_values: ["Large"], failed_values: ["Small"] } };
  const offered = (rule) => derivedInput(t, (parts) => { withCreates(parts, { rule }); addStart(parts, read); }).source.handed_over_by.some((entry) => entry.operation === "fabric/43");
  assert.equal(offered(undefined), true);
  assert.equal(offered({ excludes: [{ member: SIZE, values: ["Small"] }] }), true);
  assert.equal(offered({ excludes: [{ member: SIZE, values: ["Large"] }] }), false);
  assert.equal(offered({ requires: [{ member: SIZE, values: ["Large"] }] }), true);
  assert.equal(offered({ requires: [{ member: SIZE, values: ["Small"] }] }), false);
});

test("an input that a person may state or look up takes the ID from the same producers, unless the value sent is not the ID", (t) => {
  const offered = run(t).producers();
  for (const [source, expected] of [[{}, offered], [{ composed: { parts: ["response:value[].workspaceId", "response:value[].id"], separator: "/" } }, undefined]]) {
    const input = derivedInput(t, (parts) => {
      withCreates(parts);
      parts.rulings.members.push({ id: "M-TEST-WIDGET-STATED", operation: "fabric/42", member: WIDGET, kind: "person", lookup: { source: { operation: "fabric/1", identity: "id", ...source } }, reason: "The fixture's widget may be stated, or looked up in the widgets list." });
    });
    assert.equal(input.kind, "person");
    assert.deepEqual(input.lookup.source.handed_over_by?.map((entry) => entry.operation).sort(), expected);
  }
});
