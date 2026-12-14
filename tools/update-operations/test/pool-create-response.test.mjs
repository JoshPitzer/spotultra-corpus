import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const config = loadConfig();
const index = read("index.json");
for (const generated of [true, false]) test(`pool-template create accepts a bodyless completed 201 (${generated ? "source" : "published"})`, () => {
  let contract = read("fabric/127/operation-contract/operation-contract.json");
  if (generated) {
    const source = read(index.ids.fabric["127"].path);
    const found = findOperation(source, "Fabric", "127", config.authoring.operationKeys);
    contract = generateContract({ definitions: source.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id: "127", executionIdentity: contract.execution_identity, rules: config.contract });
  }
  const variant = contract.response.variants.find((variant) => variant.status === 201);
  assert.equal(variant.root, undefined);
  assert.equal(variant.members, undefined);
  assert.equal(variant.lifecycle.kind, "terminal");
  assert.equal(variant.headers.members.find((header) => header.name === "location").always_present, false);
});
for (const id of ["124", "125", "129", "680"]) test(`fabric/${id} does not promise an ID from the bodyless create`, () => {
  const source = read(`fabric/${id}/operation-contract/operation-contract-value-source.json`);
  function visit(value) {
    if (value && typeof value === "object") {
      assert.notEqual(value.operation, "fabric/127");
      for (const child of Object.values(value)) visit(child);
    }
  }
  visit(source);
});
