import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { codes, HOST, fixture } from "./support/fixture.mjs";

const text = (name, extra = {}) => ({ name, type: "string", ...extra });
const required = (name) => ({ name, type: "string", format: "uuid", required: true });
const annotate = (id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric" });
const widget = "/v1/workspaces/{workspaceId}/widgets/{widgetId}";
const derived = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));

function add(parts, contract, verb, parameters = []) {
  parts.contracts[contract.spotultra_id] = contract;
  parts.spec.paths[`${contract.path}?${contract.spotultra_id}`] = { [verb]: { ...annotate(contract.spotultra_id), parameters } };
}

const described = (type = "string") => ({ type });
const bodyOf = (properties) => [{ in: "body", name: "body", required: true, schema: { type: "object", properties } }];
const partsOf = (properties) => ({ type: "array", items: { type: "object", properties } });

function operation(id, name, method, path, extra = {}) {
  const names = [...path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
  return { document: "operation-contract", plane: "Fabric", spotultra_id: id, operation: name, host: HOST, method, path, path_parameters: { members: names.map(required) }, ...extra };
}

function withDelete(parts, rule) {
  add(parts, operation("30", "Delete Widget", "DELETE", widget, { response: { variants: [{ status: 200 }] } }), "delete");
  parts.rulings.record_rules.push({ id: "RR-TEST-LARGE", operation: "fabric/30", member: "path_parameters:widgetId", reason: "The fixture's delete answers success for a large widget and deletes nothing.", ...rule });
}

test("records the records of its list that an operation does not take, on the identity input, with the ruling and its reason", (t) => {
  const corpus = fixture({ change: (parts) => withDelete(parts, { excludes: [{ member: "response:value[].size", values: ["Large"] }] }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const record = derived(corpus, "30").members.find((member) => member.member === "path_parameters:widgetId");
  assert.deepEqual(record.records, { excludes: [{ member: "response:value[].size", values: ["Large"] }], basis: "ruling:RR-TEST-LARGE", reason: "The fixture's delete answers success for a large widget and deletes nothing." });
  assert.equal(derived(corpus, "1").lists[0].conditions.some((condition) => condition.member === "response:value[].size"), true);
  assert.equal(corpus.run("check").status, 0);
});

test("refuses a record rule that names a member the list's records do not have, one with no condition, and one on an input that is not an identity", (t) => {
  const missing = fixture({ change: (parts) => withDelete(parts, { requires: [{ member: "response:value[].colour", values: ["Red"] }] }) });
  t.after(missing.remove);
  assert.ok(codes(missing.run("build")).includes("record_rule_member_missing"));
  const empty = fixture({ change: (parts) => withDelete(parts, {}) });
  t.after(empty.remove);
  const refused = empty.run("build");
  assert.notEqual(refused.status, 0);
  assert.match(refused.stdout + refused.stderr, /record_rule_ruling_invalid/u);
  const person = fixture({ change: (parts) => { withDelete(parts, { excludes: [{ member: "response:value[].size", values: ["Large"] }] }); parts.rulings.record_rules[0].operation = "fabric/4"; parts.rulings.record_rules[0].member = "body:displayName"; } });
  t.after(person.remove);
  assert.match(person.run("build").stdout + person.run("build").stderr, /record_rule_member_not_identity/u);
});

function withNames(parts, names) {
  parts.rulings.value_names.push({ id: "VN-TEST-SIZE", enums: [1], names, reason: "The fixture's product calls the small size Compact in the words a person uses." });
}

test("gives an allowed value its product name on every input and every condition that takes the enum", (t) => {
  const corpus = fixture({ change: (parts) => withNames(parts, { Small: ["Compact", "Pocket size"] }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(derived(corpus, "4").members.find((member) => member.member === "body:size").meanings, { Small: ["Compact", "Pocket size"] });
  assert.deepEqual(derived(corpus, "1").lists[0].conditions.find((condition) => condition.member === "response:value[].size").meanings, { Small: ["Compact", "Pocket size"] });
  assert.equal(corpus.run("check").status, 0);
});

function withDescriptions(parts, values, name = "Size") {
  parts.spec.definitions[name] = { type: "string", enum: ["Small", "Large"], "x-ms-enum": { name, values } };
}

test("names a value by the short description its specification gives it, before the names of a ruling", (t) => {
  const corpus = fixture({ change: (parts) => {
    withDescriptions(parts, [{ value: "Small", description: "A compact widget." }, { value: "Large", description: "The widget is as large as the workspace allows it to be." }]);
    withNames(parts, { Small: ["Pocket size", "compact  widget"] });
  } });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(derived(corpus, "4").members.find((member) => member.member === "body:size").meanings, { Small: ["compact widget", "Pocket size"] });
  const repeating = fixture({ change: (parts) => withDescriptions(parts, [{ value: "Small", description: "A small widget." }, { value: "Large", description: "Large region" }]) });
  t.after(repeating.remove);
  assert.equal(repeating.run("build").status, 0);
  assert.equal(derived(repeating, "4").members.find((member) => member.member === "body:size").meanings, undefined);
  assert.deepEqual(derived(corpus, "1").lists[0].conditions.find((condition) => condition.member === "response:value[].size").meanings, { Small: ["compact widget", "Pocket size"] });
  assert.equal(corpus.run("check").status, 0);
});

test("takes no name from a description that repeats the value, from one of another value list, or where two specifications disagree", (t) => {
  const corpus = fixture({ change: (parts) => {
    withDescriptions(parts, [{ value: "Small", description: "A small." }, { value: "Large", description: "A roomy widget." }]);
    withDescriptions(parts, [{ value: "Small", description: "A small." }, { value: "Large", description: "A wide widget." }], "OtherSize");
    parts.spec.definitions.Speed = { type: "string", enum: ["Small", "Fast"], "x-ms-enum": { name: "Speed", values: [{ value: "Small", description: "A slow engine." }] } };
  } });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.equal(derived(corpus, "4").members.find((member) => member.member === "body:size").meanings, undefined);
});

function withDeprecatedSize(corpus) {
  writeFileSync(corpus.file("enum", "1", "enum.json"), JSON.stringify({ id: 1, type: "string", closed: true, values: ["Small", "Large"], deprecated_values: [{ value: "Huge", reason: "The fixture's product no longer makes huge widgets.", replacement: "Large" }] }));
}

test("a deprecated value is a value of its enum: the specification that lists it with the current values names it, and a ruling may name it", (t) => {
  const change = (parts, names = true) => {
    parts.spec.definitions.Size = { type: "string", enum: ["Small", "Large", "Huge"], "x-ms-enum": { name: "Size", values: [{ value: "Small", description: "A compact widget." }, { value: "Huge", description: "An oversized widget." }] } };
    if (names) withNames(parts, { Huge: ["Jumbo"] });
  };
  const corpus = fixture({ change });
  t.after(corpus.remove);
  withDeprecatedSize(corpus);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const meanings = { Small: ["compact widget"], Huge: ["oversized widget", "Jumbo"] };
  assert.deepEqual(derived(corpus, "4").members.find((member) => member.member === "body:size").meanings, meanings);
  assert.deepEqual(derived(corpus, "1").lists[0].conditions.find((condition) => condition.member === "response:value[].size").meanings, meanings);
  assert.equal(corpus.run("check").status, 0);
  const current = fixture({ change: (parts) => change(parts, false) });
  t.after(current.remove);
  assert.equal(current.run("build").status, 0);
  assert.equal(derived(current, "4").members.find((member) => member.member === "body:size").meanings, undefined);
  const unknown = fixture({ change });
  t.after(unknown.remove);
  assert.ok(codes(unknown.run("build")).includes("meaning_value_unknown"));
});

test("refuses a ruling whose names are not a list for each value", (t) => {
  const corpus = fixture({ change: (parts) => withNames(parts, { Small: "Compact" }) });
  t.after(corpus.remove);
  const refused = corpus.run("build");
  assert.notEqual(refused.status, 0);
  assert.match(refused.stdout + refused.stderr, /value_name_ruling_invalid/u);
});

test("refuses a name for a value the enum does not hold", (t) => {
  const corpus = fixture({ change: (parts) => withNames(parts, { Tiny: ["Pocket"] }) });
  t.after(corpus.remove);
  assert.ok(codes(corpus.run("build")).includes("meaning_value_unknown"));
});

const part = { type: "object", members: [text("path"), text("payload")] };
const definition = [text("definition.format"), { name: "definition.parts", type: "array", items: part }];

function withDefinitions(parts, { option = "format" } = {}) {
  add(parts, operation("10", "Get Widget Definition", "POST", `${widget}/getDefinition`, { effect: "read", query_parameters: { members: [text(option, { required: false })] }, response: { variants: [{ status: 200, members: definition }] } }), "post", [{ in: "query", name: option, required: false, type: "string" }]);
  add(parts, operation("11", "Update Widget Definition", "POST", `${widget}/updateDefinition`, { body: { required: true, root: { type: "object" }, members: definition.map((member) => ({ ...member, required: true })) }, response: { variants: [{ status: 200, members: [text("id")] }] } }), "post", bodyOf({ definition: { type: "object", properties: { format: described(), parts: partsOf({ path: described(), payload: described() }) } } }));
}

test("carries the read's own format option into the member of the copied content that the read may not return", (t) => {
  const corpus = fixture({ change: (parts) => withDefinitions(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(derived(corpus, "11").content, [{ input: "body:definition", handed_over_by: [{ operation: "fabric/10", returns: "response:definition", carries: [{ input: "body:definition.format", from_producer: "query_parameters:format" }] }] }]);
  const other = fixture({ change: (parts) => withDefinitions(parts, { option: "layout" }) });
  t.after(other.remove);
  assert.equal(other.run("build").status, 0);
  assert.equal(derived(other, "11").content[0].handed_over_by[0].carries, undefined);
});

function withEncodedParts(parts) {
  const encodedPart = { type: "object", members: [text("path"), text("payload"), { name: "payloadType", type: "string", enum_ref: 2 }, text("note"), { name: "noteType", type: "string", enum_ref: 1 }] };
  add(parts, operation("12", "Create Widget From Parts", "POST", `${widget}/fromParts`, { body: { required: true, root: { type: "object" }, members: [{ name: "definition.parts", type: "array", required: true, items: encodedPart }, text("cover", { required: false }), { name: "coverType", type: "string", enum_ref: 2, required: false }] }, response: { variants: [{ status: 200, members: [text("id")] }] } }), "post", bodyOf({
    definition: { type: "object", properties: { parts: partsOf({ path: described(), payload: described(), payloadType: described(), note: described(), noteType: described() }) } },
    cover: described(),
    coverType: described(),
  }));
}

test("says a text input is base64 when its sibling of the same name with Type says so, at any depth, and says nothing where the sibling names no encoding", (t) => {
  const corpus = fixture({ change: withEncodedParts });
  t.after(corpus.remove);
  mkdirSync(corpus.file("enum", "2"), { recursive: true });
  writeFileSync(corpus.file("enum", "2", "enum.json"), JSON.stringify({ id: 2, type: "string", closed: true, values: ["InlineBase64", "InlineText"] }));
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const members = derived(corpus, "12").members;
  const encoded = (member) => members.find((record) => record.member === member).encoded;
  assert.deepEqual(encoded("body:definition.parts[].payload"), { as: "base64", when: { member: "body:definition.parts[].payloadType", values: ["InlineBase64"] } });
  assert.deepEqual(encoded("body:cover"), { as: "base64", when: { member: "body:coverType", values: ["InlineBase64"] } });
  assert.equal(encoded("body:definition.parts[].note"), undefined);
  assert.equal(encoded("body:definition.parts[].path"), undefined);
  assert.equal(corpus.run("check").status, 0);
});

test("a condition ruling offers a number code as allowed values with the names its source gives, and refuses names for a value it does not list", (t) => {
  const coded = (extra) => (parts) => {
    add(parts, operation("13", "List Gauges", "GET", "/v1/workspaces/{workspaceId}/gauges", { effect: "read", path_parameters: { members: [required("workspaceId")] }, response: { variants: [{ status: 200, members: [{ name: "value", type: "array", always_present: true, items: { type: "object", members: [{ name: "id", type: "string", format: "uuid" }, text("displayName"), { name: "level", type: "integer" }] } }] }] } }), "get");
    add(parts, operation("14", "Delete Gauge", "DELETE", "/v1/workspaces/{workspaceId}/gauges/{gaugeId}", { path_parameters: { members: [required("workspaceId"), required("gaugeId")] }, response: { variants: [{ status: 200, members: [] }] } }), "delete");
    parts.rulings.condition_resources.push({ id: "CR-NUMBER-TEST-LEVEL", member: "level", reason: "The fixture's level is a code ('0 Low, 1 High'), not an amount.", ...extra });
  };
  const corpus = fixture({ change: coded({ values: [0, 1], names: { 0: ["Low"], 1: ["High"] } }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const condition = derived(corpus, "13").lists[0].conditions.find((entry) => entry.member === "response:value[].level");
  assert.deepEqual([condition.compare, condition.values, condition.meanings, condition.basis], ["fixed_values", [0, 1], { 0: ["Low"], 1: ["High"] }, "ruling:CR-NUMBER-TEST-LEVEL"]);
  assert.equal(corpus.run("check").status, 0);
  const wrong = fixture({ change: coded({ values: [0, 1], names: { 2: ["Higher"] } }) });
  t.after(wrong.remove);
  const refused = wrong.run("build");
  assert.notEqual(refused.status, 0);
  assert.match(refused.stdout + refused.stderr, /condition_values_ruling_invalid/u);
});
