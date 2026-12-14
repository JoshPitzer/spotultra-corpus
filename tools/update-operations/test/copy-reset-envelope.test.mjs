import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const source = read("tools/sources/authoring/data-factory/actions/copy-job.json");
const published = read("fabric/173/operation-contract/operation-contract.json");
const config = loadConfig();
const found = findOperation(source, "Fabric", "173", config.authoring.operationKeys);
const generated = generateContract({ definitions: source.definitions, operation: found.operation, method: found.method, plane: "Fabric", id: "173", executionIdentity: published.execution_identity, rules: config.contract });
for (const [label, contract] of [["source", generated], ["published", published]]) test(`reset status envelope has typed fields without invented business data (${label})`, () => {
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
