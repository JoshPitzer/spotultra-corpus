import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, fixture } from "./support/fixture.mjs";

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const text = (name) => ({ name, type: "string" });
const annotate = (id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric" });

const TAGS = {
  id: "R-TEST-TAGS", name: "tags", host: HOST, scope: "non-admin",
  collection_list: `${HOST}|/v1/tags`, source: { identity: "id" },
  reason: "The fixture's tags input lists tags that the tags list owns.",
};

const handover = (returns) => ({
  id: "H-TEST-TAGS", collection: `${HOST}|/v1/tags`, parameter: "tags",
  handed_over_by: [{ operation: "fabric/6", returns }],
  reason: "The fixture's bulk create returns every created tag with its id.",
});

// fabric/5 lists tags, fabric/6 creates several tags and returns them in tags[],
// fabric/7 applies a list of tag ids to a widget.
function withTags(parts, { returns = "response:tags[].id", single = false, created } = {}) {
  const tagRecord = { type: "object", members: [uuid("id"), text("displayName")] };
  parts.contracts[5] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "5", operation: "List Tags", host: HOST, method: "GET", path: "/v1/tags",
    response: { variants: [{ status: 200, members: [{ name: "value", type: "array", items: tagRecord }] }] },
  };
  parts.contracts[6] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "6", operation: "Bulk Create Tags", host: HOST, method: "POST", path: "/v1/tags/bulkCreate",
    body: { required: true, root: { type: "object" }, members: [{ name: "names", type: "array", required: true, items: { type: "string" } }] },
    response: { variants: [{ status: 201, members: created ?? [{ name: "tags", type: "array", items: tagRecord }] }] },
  };
  parts.contracts[7] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "7", operation: "Apply Tags", host: HOST, method: "POST",
    path: "/v1/workspaces/{workspaceId}/widgets/{widgetId}/applyTags",
    path_parameters: { members: [uuid("workspaceId"), uuid("widgetId")].map((m) => ({ ...m, required: true })) },
    body: {
      required: true, root: { type: "object" },
      members: [single ? { ...uuid("tags"), required: true } : { name: "tags", type: "array", required: true, items: { type: "string", format: "uuid" } }],
    },
    response: { variants: [{ status: 200, members: [] }] },
  };
  const workspace = { in: "path", name: "workspaceId", required: true, type: "string", description: "The workspace ID." };
  const widget = { in: "path", name: "widgetId", required: true, type: "string", description: "The widget ID." };
  parts.spec.paths["/v1/tags"] = { get: { ...annotate("5"), parameters: [] } };
  parts.spec.paths["/v1/tags/bulkCreate"] = {
    post: { ...annotate("6"), parameters: [{ in: "body", name: "body", required: true, schema: { $ref: "#/definitions/CreateTags" } }] },
  };
  parts.spec.paths["/v1/workspaces/{workspaceId}/widgets/{widgetId}/applyTags"] = {
    post: { ...annotate("7"), parameters: [workspace, widget, { in: "body", name: "body", required: true, schema: { $ref: "#/definitions/ApplyTags" } }] },
  };
  parts.spec.definitions.CreateTags = { type: "object", properties: { names: { type: "array", description: "The display names of the tags to create.", items: { type: "string" } } } };
  parts.spec.definitions.ApplyTags = { type: "object", properties: { tags: { type: "array", description: "The tag IDs to apply.", items: { type: "string", format: "uuid" } } } };
  parts.rulings.resources.push(TAGS);
  parts.rulings.handovers.push(handover(returns));
}

const tagsInput = (corpus) => JSON.parse(readFileSync(corpus.derived("7"), "utf8")).members.find((m) => m.member === "body:tags");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("hands the ids of every element a producer returns to an input that takes many identities", (t) => {
  const corpus = fixture({ change: (parts) => withTags(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const input = tagsInput(corpus);
  assert.equal(input.kind, "identity");
  assert.ok(input.many, "the tags input takes many identities");
  assert.equal(input.source.operation, "fabric/5");
  assert.deepEqual(input.source.handed_over_by, [{ operation: "fabric/6", returns: "response:tags[].id" }]);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.hand_over.some((line) => line.includes("response:<array>[].<member>") && /every element comes from the source list/u.test(line)));
});

test("refuses an element hand-over whose array or element member the producer does not return", (t) => {
  for (const [returns, created] of [
    ["response:labels[].id", undefined],
    ["response:tags[].key", undefined],
    ["response:tags[]", undefined],
    ["response:tags[].labels[].id", [{ name: "tags", type: "array", items: { type: "object", members: [uuid("id"), { name: "labels", type: "array", items: { type: "object", members: [uuid("id")] } }] } }]],
    ["response:tags[].id", [{ name: "tags", type: "object", members: [uuid("id")] }]],
    ["response:tags[].owner", [{ name: "tags", type: "array", items: { type: "object", members: [uuid("id"), { name: "owner", type: "object", members: [uuid("id")] }] } }]],
  ]) {
    const corpus = fixture({ change: (parts) => withTags(parts, { returns, created }) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${returns}: ${result.stdout}`);
    assert.deepEqual(failureOf(result, "handover_returns_missing"), {
      op: "fabric/7", member: "body:tags", code: "handover_returns_missing", detail: { operation: "fabric/6", returns },
    });
  }
});

test("refuses an element hand-over to an input that takes one identity", (t) => {
  const corpus = fixture({ change: (parts) => withTags(parts, { single: true }) });
  t.after(corpus.remove);
  const result = corpus.run("build");
  assert.equal(result.status, 1, result.stdout);
  assert.deepEqual(failureOf(result, "handover_elements_without_many"), {
    op: "fabric/7", member: "body:tags", code: "handover_elements_without_many", detail: { operation: "fabric/6", returns: "response:tags[].id" },
  });
});

test("refuses the element form for a handle, which takes one returned value", (t) => {
  const corpus = fixture({
    change: (parts) => {
      withTags(parts);
      parts.contracts[7].body.members.push({ name: "lease", type: "string", required: true });
      parts.spec.definitions.ApplyTags.properties.lease = { type: "string", description: "The lease taken by the bulk create." };
      parts.rulings.members.push({
        id: "M-TEST-LEASE", operation: "fabric/7", member: "body:lease", kind: "runtime", handled_by: "git-status",
        produced_by: "fabric/6", returns: "response:tags[].id", reason: "The fixture gives a handle the element form.",
      });
    },
  });
  t.after(corpus.remove);
  const result = corpus.run("build");
  assert.equal(result.status, 1, result.stdout);
  const failure = failureOf(result, "runtime_returns_missing");
  assert.equal(failure?.member, "body:lease", result.stdout);
  assert.equal(failure.detail, "response:tags[].id");
});
