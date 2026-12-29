import assert from "node:assert/strict";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const { contract: published, document: source, generate } = liveOperation("fabric/91", root);
for (const [label, contract] of [["source", generate()], ["published", published]]) test(`operation progress explicitly permits null and retains numeric constraints (${label})`, () => {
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
