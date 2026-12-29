import assert from "node:assert/strict";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const { contract: published, document: source, generate } = liveOperation("fabric/173", root);
for (const [label, contract] of [["source", generate()], ["published", published]]) test(`reset status envelope has typed fields without invented business data (${label})`, () => {
  const variant = contract.response.variants.find((variant) => variant.status === 200);
  assert.equal(variant.root.type, "object");
  assert.deepEqual(variant.members.map((member) => member.name), ["response.version.major", "response.version.minor", "response.version.build", "response.version.revision", "response.version.majorRevision", "response.version.minorRevision", "response.statusCode", "response.reasonPhrase", "response.isSuccessStatusCode"]);
  assert.equal(variant.members.find((member) => member.name === "response.statusCode").type, "integer");
  assert.equal(variant.members.find((member) => member.name === "response.isSuccessStatusCode").type, "boolean");
  assert.ok(variant.members.every((member) => member.always_present === false));
});
test("reset keeps its request and terminal lifecycle", () => {
  assert.deepEqual(published.body.members.map((member) => member.name), ["resetAllCopyJobEntities", "copyJobEntitiesToReset"]);
  assert.deepEqual(published.response.variants[0].lifecycle, { kind: "terminal" });
  assert.ok(published.body.members.every((member) => member.required === false));
});

test("reset preserves the documented empty-success alternative", () => {
  assert.equal(source.definitions["copyJob.ResetStatusEnvelope"].nullable, true);
  assert.equal(published.response.variants[0].root.nullable, true);
});
