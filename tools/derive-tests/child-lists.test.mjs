import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, fixture } from "./support/fixture.mjs";

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const text = (name) => ({ name, type: "string" });
const required = (name) => ({ name, type: "string", format: "uuid", required: true });
const annotate = (id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric" });
const widgetPath = { members: [required("workspaceId"), required("widgetId")] };
const runs = [text("status"), { name: "startedAt", type: "string", format: "date-time" }, { name: "size", type: "string", enum_ref: 1 }];

function list(id, operation, path, extra = {}) {
  return {
    document: "operation-contract", plane: "Fabric", spotultra_id: id, operation, host: HOST, method: "GET", path,
    path_parameters: widgetPath,
    response: { variants: [{ status: 200, members: [{ name: "value", type: "array", items: { type: "object", members: runs } }] }] },
    ...extra,
  };
}

function withChildren(parts) {
  const base = "/v1/workspaces/{workspaceId}/widgets/{widgetId}";
  parts.contracts[5] = list("5", "List Widget Runs", `${base}/runs`);
  parts.contracts[6] = list("6", "List Widget Runs (Preview)", `${base}/runs`);
  parts.contracts[7] = list("7", "List Widget Logs", `${base}/logs`, { query_parameters: { members: [{ name: "since", type: "string", required: true }] } });
  parts.contracts[8] = {
    ...list("8", "List Widget Parts", `${base}/parts`),
    response: { variants: [{ status: 200, members: [uuid("id"), { name: "labels", type: "array", items: { type: "object", members: [text("displayName")] } }] }] },
  };
  for (const [id, suffix] of [["5", "runs"], ["7", "logs"], ["8", "parts"]]) parts.spec.paths[`${base}/${suffix}`] = { get: { ...annotate(id), parameters: [] } };
  parts.spec.paths[`${base}/runs`].get = { ...annotate("5"), parameters: [] };
  parts.spec.paths[`${base}/runs?preview`] = { get: { ...annotate("6"), parameters: [] } };
  parts.rulings.list_names.push({ id: "L-TEST-RUNS", operation: "fabric/5", records: "response:value[]", key: ["startedAt"], name: null, reason: "The fixture's run records have no key of their own and no input takes one; a run is told apart by the time it started." });
  for (const [id, operation] of [["RUNS-PREVIEW", "fabric/6"], ["LOGS", "fabric/7"]]) parts.rulings.list_names.push({ id: `L-TEST-${id}`, operation, records: "response:value[]", key: ["startedAt"], name: null, reason: "The fixture's records have no key of their own; one is told apart by the time it started." });
}

const read = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));

test("offers each list read under a record as a child-list condition of the parent list, and describes that list", (t) => {
  const corpus = fixture({ change: withChildren });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const children = read(corpus, "1").lists[0].conditions.filter((condition) => condition.compare === "child_list");
  assert.deepEqual(children, [{
    member: "response:value[].id",
    compare: "child_list",
    child: {
      operation: "fabric/5",
      records: "response:value[]",
      context: [
        { input: "path_parameters:workspaceId", from: "path_parameters:workspaceId" },
        { input: "path_parameters:widgetId", from_member: "response:value[].id" },
      ],
    },
    applied: "after-reading",
    basis: "rule:child-list",
  }]);
  const described = read(corpus, "5").lists;
  assert.equal(described.length, 1);
  assert.deepEqual(described[0].conditions.map((condition) => [condition.member, condition.compare]), [
    ["response:value[].status", "value"],
    ["response:value[].startedAt", "date"],
    ["response:value[].size", "fixed_values"],
  ]);
  for (const id of ["6", "7"]) assert.deepEqual(read(corpus, id).lists.map((entry) => entry.records), ["response:value[]"], id);
  for (const id of ["2", "8"]) assert.equal(read(corpus, id).lists, undefined, id);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.sets.some((line) => /compare child_list/u.test(line) && /at least one record of the child list/u.test(line) && /child list is empty does not satisfy/u.test(line) && /never means the latest/u.test(line)));
});

function withKinds(parts) {
  withChildren(parts);
  const typed = { name: "type", type: "string", enum_ref: 1 };
  parts.contracts[1].response.variants[0].members[0].items.members.push(typed);
  parts.contracts[1].query_parameters = { members: [{ name: "type", type: "string", enum_ref: 1, required: false }] };
  parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: "type", type: "string" });
  const workspace = { members: [required("workspaceId")] };
  const records = (members) => ({ variants: [{ status: 200, members: [{ name: "value", type: "array", items: { type: "object", members } }] }] });
  const one = (name) => ({ members: [required("workspaceId"), required(name)] });
  const add = (id, operation, method, path, extra) => { parts.contracts[id] = { document: "operation-contract", plane: "Fabric", spotultra_id: id, operation, host: HOST, method, path, ...extra }; parts.spec.paths[path] = { ...(parts.spec.paths[path] ?? {}), [method.toLowerCase()]: { ...annotate(id), parameters: [] } }; };
  add("20", "List Gizmos", "GET", "/v1/workspaces/{workspaceId}/gizmos", { path_parameters: workspace, response: records([uuid("id"), text("displayName"), typed]) });
  add("21", "Delete Gizmo", "DELETE", "/v1/workspaces/{workspaceId}/gizmos/{gizmoId}", { path_parameters: one("gizmoId"), response: { variants: [{ status: 200, members: [] }] } });
  add("22", "List Gadgets", "GET", "/v1/workspaces/{workspaceId}/gadgets", { path_parameters: workspace, response: records([uuid("id"), text("displayName")]) });
  add("23", "Delete Gadget", "DELETE", "/v1/workspaces/{workspaceId}/gadgets/{gadgetId}", { path_parameters: one("gadgetId"), response: { variants: [{ status: 200, members: [] }] } });
}

test("a list whose records are of the kind the general list returns gains the lists read under the general list's records, bound to its own record's ID; a list of another kind gains none", (t) => {
  const corpus = fixture({ change: withKinds });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const children = (id) => read(corpus, id).lists[0].conditions.filter((condition) => condition.compare === "child_list");
  const general = children("1");
  assert.ok(general.length >= 1 && general.every((condition) => condition.basis === "rule:child-list"));
  const typed = children("20");
  assert.deepEqual(typed.map((condition) => condition.child.operation), general.map((condition) => condition.child.operation));
  for (const condition of typed) {
    assert.equal(condition.basis, "rule:child-list-of-kind");
    assert.equal(condition.member, "response:value[].id");
    assert.deepEqual(condition.child.context.filter((binding) => binding.from_member !== undefined).map((binding) => binding.from_member), ["response:value[].id"]);
  }
  assert.deepEqual(children("22"), []);
  assert.equal(corpus.run("check").status, 0);
});

function withHistory(parts) {
  withKinds(parts);
  parts.rulings.list_history.push({
    id: "HISTORY-TEST", operation: "fabric/5", records: "response:value[]",
    ordering: { member: "response:value[].startedAt", basis: "The start time establishes recency." },
    coverage: { complete: false, complete_below: 100, basis: "The service retains at most 100 runs." },
    timestamps: ["response:value[].startedAt"],
    comparison: { quantity: "time", unit: "UTC instant", semantics: "timestamp", precision: "instant" },
    reason: "The fixture returns the most recent runs and reports each start time in UTC.",
  });
}

test("history rules reach general and typed parents and only the named timestamp conditions", (t) => {
  const corpus = fixture({ change: withHistory });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const [rule] = JSON.parse(readFileSync(corpus.file("tools/rulings/value-source-rulings.json"), "utf8")).list_history;
  for (const id of ["1", "20"]) {
    const child = read(corpus, id).lists[0].conditions.find(c => c.child?.operation === "fabric/5").child;
    assert.deepEqual(child.ordering, rule.ordering);
    assert.deepEqual(child.coverage, rule.coverage);
  }
  const dates = read(corpus, "5").lists[0].conditions.filter(c => c.comparison);
  assert.deepEqual(dates.map(c => c.member), rule.timestamps);
  assert.deepEqual(dates[0].comparison, rule.comparison);
});

for (const [name, mutate, problem] of [
  ["duplicate history", (rule, rows) => rows.push({ ...rule, id: "HISTORY-OTHER" }), "list_history_duplicate"],
  ["missing timestamp", rule => rule.timestamps.push("response:value[].unknown"), "history_timestamp_missing"],
  ["non-date timestamp", rule => rule.timestamps.push("response:value[].status"), "history_timestamp_missing"],
  ["unrelated ordering", rule => { rule.ordering.member = "response:value[].unknown"; }, "list_history_invalid"],
  ["invalid retention bound", rule => { rule.coverage.complete_below = 0; }, "list_history_invalid"],
  ["unrelated retention field", rule => { rule.coverage.retained_from = "response:value[].missing"; }, "list_history_invalid"],
  ["missing comparison unit", rule => { delete rule.comparison.unit; }, "shape_key_missing"],
]) {
  test("history rulings reject " + name, (t) => {
    const corpus = fixture({ change(parts) {
      withHistory(parts);
      const rows = parts.rulings.list_history;
      mutate(rows[0], rows);
    } });
    t.after(corpus.remove);
    const build = corpus.run("build");
    assert.notEqual(build.status, 0);
    assert.match(build.stdout + build.stderr, new RegExp(problem));
  });
}
