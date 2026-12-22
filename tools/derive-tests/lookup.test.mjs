import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { codes, HOST, fixture } from "./support/fixture.mjs";

const text = (name, extra = {}) => ({ name, type: "string", ...extra });
const uuid = (name, extra = {}) => ({ name, type: "string", format: "uuid", ...extra });
const annotate = (id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric" });
const grants = "/v1/workspaces/{workspaceId}/widgets/{widgetId}/grants";
const PEOPLE = `${HOST}|/v1/people`;
const TEAMS = `${HOST}|/v1/teams`;

function operation(id, name, method, path, extra) {
  const names = [...path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
  return { document: "operation-contract", plane: "Fabric", spotultra_id: id, operation: name, host: HOST, method, path, ...(names.length ? { path_parameters: { members: names.map((member) => uuid(member, { required: true })) } } : {}), ...extra };
}

const list = (members) => ({ response: { variants: [{ status: 200, members: [{ name: "value", type: "array", items: { type: "object", members } }] }] } });
const kind = { name: "principal.type", type: "string", enum_ref: 1 };

function withDirectory(parts, { lists = { Small: PEOPLE, Large: TEAMS }, sibling = "type", filter = "query_parameters:$filter" } = {}) {
  const add = (contract, verb, parameters = []) => {
    parts.contracts[contract.spotultra_id] = contract;
    parts.spec.paths[`${contract.path}?${contract.spotultra_id}`] = { [verb]: { ...annotate(contract.spotultra_id), parameters } };
  };
  add(operation("20", "List People", "GET", "/v1/people", { query_parameters: { members: [text("$filter", { required: false })] }, ...list([uuid("id"), text("displayName"), text("mail")]) }), "get", [{ in: "query", name: "$filter", required: false, type: "string" }]);
  add(operation("21", "List Teams", "GET", "/v1/teams", list([uuid("id"), text("displayName")])), "get");
  add(operation("22", "Grant Widget", "POST", grants, {
    body: { required: true, root: { type: "object" }, members: [uuid("principal.id", { required: true }), { ...kind, required: true }] },
    response: { variants: [{ status: 201, members: [uuid("id")] }] },
  }), "post");
  add(operation("23", "List Widget Grants", "GET", grants, list([uuid("id"), uuid("principal.id"), kind])), "get");
  parts.rulings.resources.push({
    id: "R-GRANTEE", name_pattern: "principal\\.id$", kind: "gap", gap: "external:directory", lookup: { sibling, lists },
    reason: "The fixture's grantee is a directory object whose sibling type says which directory list holds it.",
  });
  parts.rulings.match_filters.push({
    id: "MF-PEOPLE", collections: [PEOPLE], input: filter, between: " eq '", after: "'", escape: [{ text: "'", as: "''" }], join: " and ",
    reason: "The fixture's people list is a directory too large to read to its end for one match.",
  });
}

const derived = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));
const filter = { input: "query_parameters:$filter", between: " eq '", after: "'", escape: [{ text: "'", as: "''" }], join: " and ", basis: "ruling:MF-PEOPLE" };

test("a gap with a sibling type carries a lookup with one identity source per type, and a directory source carries its match filter", (t) => {
  const corpus = fixture({ change: withDirectory });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const record = derived(corpus, "22").members.find((member) => member.member === "body:principal.id");
  assert.equal(record.kind, "gap");
  assert.equal(record.gap, "external:directory");
  assert.equal(record.basis, "ruling:R-GRANTEE");
  assert.equal(record.lookup.by, "body:principal.type");
  assert.deepEqual(Object.keys(record.lookup.sources), ["Small", "Large"]);
  assert.deepEqual(record.lookup.sources.Small, {
    operation: "fabric/20", collection: "/v1/people", scope: "caller", records: "response:value[]", identity: "response:value[].id", name: "response:value[].displayName",
    match_on: ["response:value[].displayName", "response:value[].mail"], paging: { by: "none" }, match_filter: filter,
  });
  assert.equal(record.lookup.sources.Large.operation, "fabric/21");
  assert.equal(record.lookup.sources.Large.match_filter, undefined);
  assert.equal(corpus.run("check").status, 0);
});

test("a condition on such an identity keeps its gap and carries the same lookup, by the record's own type member", (t) => {
  const corpus = fixture({ change: withDirectory });
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  const condition = derived(corpus, "23").lists[0].conditions.find((entry) => entry.member === "response:value[].principal.id");
  assert.equal(condition.compare, "identity");
  assert.equal(condition.resource.gap, "external:directory");
  assert.equal(condition.resource.lookup.by, "response:value[].principal.type");
  assert.deepEqual(Object.keys(condition.resource.lookup.sources), ["Small", "Large"]);
  assert.equal(condition.resource.lookup.sources.Small.match_filter.input, "query_parameters:$filter");
});

test("each directory list named by a lookup is described in its own file", (t) => {
  const corpus = fixture({ change: withDirectory });
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  assert.deepEqual(derived(corpus, "20").lists.map((entry) => entry.records), ["response:value[]"]);
  assert.deepEqual(derived(corpus, "21").lists.map((entry) => entry.records), ["response:value[]"]);
});

test("a gap whose sibling type member does not exist carries no lookup, while the directory list keeps its filter for its own key", (t) => {
  const corpus = fixture({ change: (parts) => withDirectory(parts, { sibling: "sort" }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.equal(derived(corpus, "22").members.find((member) => member.member === "body:principal.id").lookup, undefined);
  assert.deepEqual(derived(corpus, "20").lists[0].conditions.find((entry) => entry.member === "response:value[].id").resource.match_filter, filter);
});

test("refuses a lookup for a value the sibling member does not allow", (t) => {
  const corpus = fixture({ change: (parts) => withDirectory(parts, { lists: { Small: PEOPLE, Huge: TEAMS } }) });
  t.after(corpus.remove);
  const result = corpus.run("build");
  assert.equal(result.status, 1);
  assert.ok(codes(result).includes("lookup_value_unknown"));
});

test("a lookup may name a deprecated value of its sibling member, which stays valid", (t) => {
  const corpus = fixture({ change: withDirectory });
  t.after(corpus.remove);
  writeFileSync(corpus.file("enum", "1", "enum.json"), JSON.stringify({ id: 1, type: "string", closed: true, values: ["Small"], deprecated_values: [{ value: "Large", reason: "The fixture's directory no longer creates large principals.", replacement: "Small" }] }));
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(Object.keys(derived(corpus, "22").members.find((member) => member.member === "body:principal.id").lookup.sources), ["Small", "Large"]);
  assert.equal(corpus.run("check").status, 0);
});

test("refuses a match filter whose input the list does not take", (t) => {
  const corpus = fixture({ change: (parts) => withDirectory(parts, { filter: "query_parameters:$search" }) });
  t.after(corpus.remove);
  const result = corpus.run("build");
  assert.equal(result.status, 1);
  assert.ok(codes(result).includes("match_filter_input_invalid"));
});

test("refuses a lookup ruling that names a collection no operation lists", (t) => {
  const corpus = fixture({ change: (parts) => withDirectory(parts, { lists: { Small: `${HOST}|/v1/nobody` } }) });
  t.after(corpus.remove);
  const result = corpus.run("build");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr + result.stdout, /ruling_collection_without_list/);
});

function withSignInName(parts, row = {}) {
  withDirectory(parts);
  parts.rulings.sign_in_names.push({ id: "SN-TEST-GRANT", operation: "fabric/22", member: "body:principal.id", for: "Small", operations: ["fabric/21"], reason: "The fixture's other grant makes the same change and takes a sign-in name.", ...row });
}

test("a looked-up gap records the operations that take a user's sign-in name instead, and the kind of principal they apply to", (t) => {
  const corpus = fixture({ change: (parts) => withSignInName(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const record = derived(corpus, "22").members.find((member) => member.member === "body:principal.id");
  assert.deepEqual(record.sign_in_name, { for: "Small", operations: ["fabric/21"], basis: "ruling:SN-TEST-GRANT" });
  assert.equal(corpus.run("check").status, 0);
});

test("refuses a sign-in-name counterpart for a kind the lookup does not have, or naming an operation that is not in the corpus", (t) => {
  const kind = fixture({ change: (parts) => withSignInName(parts, { for: "Medium" }) });
  t.after(kind.remove);
  assert.ok(codes(kind.run("build")).includes("sign_in_name_kind_unknown"));
  const missing = fixture({ change: (parts) => withSignInName(parts, { operations: ["fabric/999"] }) });
  t.after(missing.remove);
  assert.ok(codes(missing.run("build")).includes("sign_in_name_operation_missing"));
});
