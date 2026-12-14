import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const source = read("tools/sources/authoring/operations/actions/operation.json");
const published = read("fabric/91/operation-contract/operation-contract.json");
const config = loadConfig();
const found = findOperation(source, "Fabric", "91", config.authoring.operationKeys);
const generated = generateContract({ definitions: source.definitions, operation: found.operation, method: found.method, plane: "Fabric", id: "91", executionIdentity: published.execution_identity, rules: config.contract });
for (const [label, contract] of [["source", generated], ["published", published]]) test(`operation progress explicitly permits null and retains numeric constraints (${label})`, () => {
  const variant = contract.response.variants.find((variant) => variant.status === 200);
  assert.deepEqual(variant.members.find((member) => member.name === "percentComplete"), { name: "percentComplete", type: "integer", always_present: false, nullable: true, format: "int32", minimum: 0, maximum: 100 });
  assert.deepEqual(variant.nullable_containers, ["error"]);
  assert.equal(variant.members.find((member) => member.name === "status").always_present, true);
});
test("progress nullability does not change status read lifecycle", () => {
  assert.deepEqual(published.response.variants[0].lifecycle, { kind: "terminal" });
  assert.equal(published.method, "GET");
  assert.equal(source.definitions["platform.OperationState"].properties.error.nullable, true);
});
