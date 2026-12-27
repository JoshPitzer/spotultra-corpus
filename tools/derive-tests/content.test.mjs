import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, fixture } from "./support/fixture.mjs";

const text = (name, extra = {}) => ({ name, type: "string", ...extra });
const required = (name) => ({ name, type: "string", format: "uuid", required: true });
const annotate = (id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric" });
const parts = (extra = {}) => ({ type: "object", members: [text("path", extra), text("payload", extra), { name: "payloadType", type: "string", enum_ref: 1, ...extra }] });
const definition = (extra = {}) => [text("definition.format"), { name: "definition.parts", type: "array", items: parts(extra) }];
const base = "/v1/workspaces/{workspaceId}";
const described = (type) => ({ type });
const partsSchema = { type: "array", items: { type: "object", properties: { path: described("string"), payload: described("string"), payloadType: described("string") } } };
const bodyOf = (properties) => [{ in: "body", name: "body", required: true, schema: { type: "object", properties } }];
const definitionSchema = (properties = { format: described("string"), parts: partsSchema }) => ({ type: "object", properties });

function operation(id, name, method, path, extra) {
  const names = [...path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
  return { document: "operation-contract", plane: "Fabric", spotultra_id: id, operation: name, host: HOST, method, path, path_parameters: { members: names.map(required) }, ...extra };
}

const returns = (members) => ({ response: { variants: [{ status: 200, members }] } });
const takes = (members) => ({ body: { required: true, root: { type: "object" }, members }, response: { variants: [{ status: 200, members: [text("id")] }] } });

function withContent(fixtureParts) {
  const add = (contract, verb, parameters = []) => {
    fixtureParts.contracts[contract.spotultra_id] = contract;
    fixtureParts.spec.paths[`${contract.path}?${contract.spotultra_id}`] = { [verb]: { ...annotate(contract.spotultra_id), parameters } };
  };
  fixtureParts.contracts[4].body.members.push(...definition({ required: true }));
  fixtureParts.spec.definitions.CreateWidgetRequest.properties.definition = definitionSchema();
  add(operation("10", "Get Widget Definition", "POST", `${base}/widgets/{widgetId}/getDefinition`, { effect: "read", ...returns(definition()) }), "post");
  add(operation("11", "Update Widget Definition", "POST", `${base}/widgets/{widgetId}/updateDefinition`, takes(definition({ required: true }))), "post", bodyOf({ definition: definitionSchema() }));
  add(operation("12", "Get Gadget Definition", "POST", `${base}/gadgets/{gadgetId}/getDefinition`, { effect: "read", ...returns(definition()) }), "post");
  add(operation("13", "Create Gadget", "POST", `${base}/gadgets`, takes([text("displayName", { required: true }), ...definition({ required: true })])), "post", bodyOf({ definition: definitionSchema() }));
  add(operation("14", "List Gadgets", "GET", `${base}/gadgets`, returns([{ name: "value", type: "array", items: { type: "object", members: [text("id"), text("displayName")] } }])), "get");
  add(operation("15", "Export Widget Definitions", "POST", `${base}/widgets/bulkExportDefinitions`, { effect: "read", ...returns([{ name: "definitionParts", type: "array", items: parts() }]) }), "post");
  add(operation("16", "Import Widget Definitions", "POST", `${base}/widgets/bulkImportDefinitions`, takes([{ name: "definitionParts", type: "array", required: true, items: parts({ required: true }) }])), "post");
  add(operation("17", "Get Widget Outline", "GET", `${base}/widgets/{widgetId}/outline`, returns([text("definition.format")])), "get");
  add(operation("18", "Rewrite Widget Definition", "POST", `${base}/widgets/{widgetId}/rewriteDefinition`, returns(definition())), "post");
  add(operation("19", "Set Widget Mode", "POST", `${base}/widgets/{widgetId}/setMode`, takes([{ name: "definition.format", type: "string", enum_ref: 1 }, { name: "definition.mode", type: "string", enum_ref: 1 }])), "post", bodyOf({ definition: definitionSchema({ format: described("string"), mode: described("string") }) }));
  fixtureParts.rulings.list_names.push({ id: "L-TEST-PARTS", operation: "fabric/15", records: "response:definitionParts[]", key: null, name: "path", reason: "The fixture's definition parts are called by their path. Unknown: the path is not shown to be unique in one read. Settles it: exporting two widgets whose parts share a path." });
}

const content = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8")).content;
const whole = (operation) => [{ input: "body:definition", handed_over_by: [{ operation, returns: "response:definition" }] }];

test("pairs a body input with the read of the same record collection that returns all of it, and with no other", (t) => {
  const corpus = fixture({ change: withContent });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(content(corpus, "4"), whole("fabric/10"));
  assert.deepEqual(content(corpus, "11"), whole("fabric/10"));
  assert.deepEqual(content(corpus, "13"), whole("fabric/12"));
  assert.deepEqual(content(corpus, "16"), [{ input: "body:definitionParts", handed_over_by: [{ operation: "fabric/15", returns: "response:definitionParts" }] }]);
  assert.equal(content(corpus, "19"), undefined);
  for (const id of ["1", "2", "3", "10", "12", "14", "15", "17", "18"]) assert.equal(content(corpus, id), undefined, id);
  assert.equal(corpus.run("check").status, 0);
});

test("leaves the member records under a paired input as they were", (t) => {
  const corpus = fixture({ change: withContent });
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  const members = JSON.parse(readFileSync(corpus.derived("11"), "utf8")).members.filter((record) => record.member.startsWith("body:definition"));
  assert.deepEqual(members.map((record) => [record.member, record.kind, record.source?.handed_over_by]), [
    ["body:definition.format", "person", undefined],
    ["body:definition.parts[].path", "person", undefined],
    ["body:definition.parts[].payload", "person", undefined],
    ["body:definition.parts[].payloadType", "fixed_values", undefined],
  ]);
});

const item = (id, collection) => ({ id, name: `item-${id}`, type: `Item${id}`, collection, definition_sources: [] });

test("links the definition input of every operation on an item's collection to that item, and no other input", (t) => {
  const corpus = fixture({ change: (fixtureParts) => { withContent(fixtureParts); fixtureParts.items = [item(1, `${base}/widgets`)]; } });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(content(corpus, "4"), [{ input: "body:definition", definition_ref: 1, handed_over_by: [{ operation: "fabric/10", returns: "response:definition" }] }]);
  assert.deepEqual([content(corpus, "11")[0].definition_ref, content(corpus, "11")[0].replaces], [1, true]);
  assert.equal(content(corpus, "13")[0].definition_ref, undefined);
  assert.equal(content(corpus, "16")[0].definition_ref, undefined);
  assert.equal(corpus.run("check").status, 0);
});

test("refuses an item whose collection no operation's definition belongs to", (t) => {
  const corpus = fixture({ change: (fixtureParts) => { withContent(fixtureParts); fixtureParts.items = [item(1, `${base}/widgets`), item(2, `${base}/gizmos`)]; } });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  assert.deepEqual(build.json.detail.map(({ code, detail }) => [code, detail]), [["item_definition_unlinked", 2]]);
});
