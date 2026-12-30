import assert from "node:assert/strict";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const { contract: published, document: source, generate } = liveOperation("fabric/225", root);
for (const [label, contract] of [["source", generate()], ["published", published]]) test(`parameter description stays present and permits null (${label})`, () => {
  const items = contract.response.variants[0].members.find((member) => member.name === "value").items.members;
  assert.deepEqual(items.find((member) => member.name === "description"), { name: "description", type: "string", always_present: true, nullable: true });
  assert.equal(items.find((member) => member.name === "name").always_present, true);
  assert.equal(items.find((member) => member.name === "isRequired").type, "boolean");
  assert.equal(items.find((member) => member.name === "defaultValue").type, "discriminated_scalar");
});
test("parameter default types and required source description are preserved", () => {
  assert.ok(source.definitions["dataflow.DataflowParameter"].required.includes("description"));
  const branches = published.response.variants[0].discriminators.find((entry) => entry.path === "value[].type").branches;
  assert.deepEqual(branches.map((branch) => [branch.value, branch.member_types[0].type]), [["String", "string"], ["Boolean", "boolean"], ["Integer", "integer"], ["Number", "number"], ["DateTime", "string"], ["DateTimeZone", "string"], ["Date", "string"], ["Time", "string"], ["Duration", "string"]]);
});
