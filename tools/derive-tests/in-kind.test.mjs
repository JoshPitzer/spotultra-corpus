import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture, snapshot } from "./support/fixture.mjs";

const records = "response:value[]";
const key = records + ".id";
const context = "path_parameters:workspaceId";

function example(t, change = () => {}) {
  const corpus = fixture({ change(parts) {
    const path = "/v1/workspaces/{workspaceId}/widgets";
    const other = "/v1/workspaces/{workspaceId}/largeWidgets";
    parts.contracts[5] = { ...structuredClone(parts.contracts[1]), spotultra_id: "5", operation: "List Large Widgets", path: other };
    parts.spec.paths[other] = { get: structuredClone(parts.spec.paths[path].get) };
    parts.spec.paths[other].get["x-spotultra-spotultra-id"] = "5";
    const read = {
      operation: "fabric/1", records, with: { operation: "fabric/5", records },
      inputs: [{ input: context, from_input: context }],
      members: [{ from: key, to: key }],
    };
    const group = {
      id: "widgets", resource: "Widgets", reads: [read],
      reason: "In the fixture the second list returns widgets in the same workspace with the same unique widget ID.",
    };
    change(read, group);
    parts.rulings.in_kind.push(group);
  } });
  t.after(corpus.remove);
  return corpus;
}

test("only the originating list carries the projection and both keys come from list identities", (t) => {
  const corpus = example(t);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const list = (id) => JSON.parse(readFileSync(corpus.derived(id))).lists[0];
  const [join] = list("1").in_kind;
  assert.equal(join.group, "widgets");
  assert.equal(join.list, undefined);
  assert.deepEqual(join.with, { operation: "fabric/5", records, key: list("5").key[0] });
  assert.deepEqual(join.members, [{ from: key, to: list("1").key[0] }]);
  assert.equal(list("5").in_kind, undefined);
  assert.equal(corpus.run("check").status, 0);
});

for (const [reason, change] of [
  ["list_invalid", (r) => { r.with.operation = "fabric/99"; }],
  ["duplicate", (r, group) => { group.reads.push(r); }],
  ["member_invalid", (r) => { r.members[0].from = records + ".unknown"; }],
  ["key_unmapped", (r) => { r.members[0].from = records + ".displayName"; }],
  ["input_unfilled", (r) => { r.inputs = []; }],
  ["condition_invalid", (r) => { r.where = [{ member: key, equals_input: "path_parameters:other" }]; }],
  ["write_invalid", (r) => { r.writes = [{ operation: "fabric/2", evidence: "a read" }]; }],
]) {
  test("an invalid in-kind ruling writes nothing: " + reason, (t) => {
    const corpus = example(t, change);
    const before = snapshot(corpus.root);
    const result = corpus.run("build");
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, new RegExp("in_kind_" + reason));
    assert.deepEqual(snapshot(corpus.root), before);
  });
}
