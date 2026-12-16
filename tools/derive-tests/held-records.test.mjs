import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, fixture } from "./support/fixture.mjs";

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const text = (name) => ({ name, type: "string" });

const ENTRY = {
  operation: "fabric/5", records: "response:value[]", identity: "response:value[].id", name: "response:value[].displayName",
  context: [{ input: "path_parameters:workspaceId", from_producer: "path_parameters:workspaceId" }],
};
const REASON = "The fixture's large widgets list returns the workspace's widgets of one size, the same records as its widgets list.";

// fabric/5 lists the large widgets of a workspace: the same records as fabric/1, the widgets list
// that supplies fabric/2's widgetId.
function withHolder(parts, { entry = ENTRY, member = "path_parameters:widgetId", row = {} } = {}) {
  parts.contracts[5] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "5", operation: "List Large Widgets", host: HOST, method: "GET",
    path: "/v1/workspaces/{workspaceId}/largeWidgets",
    path_parameters: { members: [{ ...uuid("workspaceId"), required: true }] },
    response: { variants: [{ status: 200, members: [{ name: "value", type: "array", items: { type: "object", members: [uuid("id"), text("displayName"), uuid("workspaceId")] } }] }] },
  };
  parts.spec.paths["/v1/workspaces/{workspaceId}/largeWidgets"] = {
    get: {
      "x-spotultra-spotultra-id": "5", "x-spotultra-plane": "Fabric",
      parameters: [{ in: "path", name: "workspaceId", required: true, type: "string", description: "The workspace ID." }],
    },
  };
  parts.rulings.held_records.push({ id: "HR-TEST-WIDGET", operation: "fabric/2", member, held_by: [entry], reason: REASON, ...row });
}

const widgetId = (corpus) => JSON.parse(readFileSync(corpus.derived("2"), "utf8")).members.find((m) => m.member === "path_parameters:widgetId");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("copies a held_records ruling into the identity source with the ruling as its basis", (t) => {
  const corpus = fixture({ change: (parts) => withHolder(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const input = widgetId(corpus);
  assert.equal(input.source.operation, "fabric/1");
  assert.deepEqual(input.source.held_by, [{ ...ENTRY, basis: "ruling:HR-TEST-WIDGET", reason: REASON }]);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.hand_over.some((line) => line.startsWith("source.held_by lists earlier lists")));
});

test("refuses a held_by entry that does not describe the holder's one list", (t) => {
  for (const [entry, code, detail] of [
    [{ ...ENTRY, operation: "fabric/1" }, "held_holder_invalid", "fabric/1"],
    [{ ...ENTRY, operation: "fabric/4" }, "held_holder_invalid", "fabric/4"],
    [{ ...ENTRY, records: "response:items[]" }, "held_list_mismatch", { operation: "fabric/5", records: "response:items[]" }],
    [{ ...ENTRY, identity: "response:value[].widgetKey" }, "held_identity_missing", { operation: "fabric/5", identity: "response:value[].widgetKey" }],
    [{ ...ENTRY, name: "response:value[].title" }, "held_name_missing", { operation: "fabric/5", name: "response:value[].title" }],
    [{ ...ENTRY, context: [{ input: "path_parameters:folderId", from_producer: "path_parameters:workspaceId" }] }, "held_binding_input_missing",
      { operation: "fabric/5", input: "path_parameters:folderId", from_producer: "path_parameters:workspaceId" }],
    [{ ...ENTRY, context: [{ input: "path_parameters:workspaceId", from_producer: "query_parameters:size" }] }, "held_binding_source_missing",
      { operation: "fabric/5", input: "path_parameters:workspaceId", from_producer: "query_parameters:size" }],
    [{ ...ENTRY, context: [] }, "held_context_empty", "fabric/5"],
    [{ ...ENTRY, match_on: ["response:value[].displayName"] }, "held_key_unknown", "match_on"],
  ]) {
    const corpus = fixture({ change: (parts) => withHolder(parts, { entry }) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}`);
    assert.deepEqual(failureOf(result, code), { op: "fabric/2", member: "path_parameters:widgetId", code, detail }, `${code}: ${result.stdout}`);
  }
});

test("refuses a held_records ruling that is malformed or names an input that is not an identity", (t) => {
  const malformed = fixture({ change: (parts) => withHolder(parts, { row: { held_by: [] } }) });
  t.after(malformed.remove);
  const empty = malformed.run("build");
  assert.equal(empty.status, 2, empty.stdout + empty.stderr);
  assert.match(empty.stderr, /held_records_ruling_invalid/);
  const person = fixture({ change: (parts) => withHolder(parts, { member: "body:displayName", row: { operation: "fabric/4" } }) });
  t.after(person.remove);
  const notIdentity = person.run("build");
  assert.equal(notIdentity.status, 2, notIdentity.stdout + notIdentity.stderr);
  assert.match(notIdentity.stderr, /held_records_member_not_identity/);
});
