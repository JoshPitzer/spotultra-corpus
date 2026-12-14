import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const source = read("tools/sources/authoring/dataflows/actions/dataflow-parameters.json");
const published = read("fabric/225/operation-contract/operation-contract.json");
const config = loadConfig();
const found = findOperation(source, "Fabric", "225", config.authoring.operationKeys);
const generated = generateContract({ definitions: source.definitions, operation: found.operation, method: found.method, plane: "Fabric", id: "225", executionIdentity: published.execution_identity, rules: config.contract });
for (const [label, contract] of [["source", generated], ["published", published]]) test(`parameter description stays present and permits null (${label})`, () => {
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
