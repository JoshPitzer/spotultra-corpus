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
function contracts(id) {
  const published = read(`fabric/${id}/operation-contract/operation-contract.json`);
  const source = read(index.ids.fabric[id].path);
  const found = findOperation(source, "Fabric", id, config.authoring.operationKeys);
  const generated = generateContract({ definitions: source.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id, executionIdentity: published.execution_identity, rules: config.contract });
  return [generated, published];
}
function descriptions(members) {
  return (members ?? []).flatMap((member) => [
    ...(member.name === "description" ? [member] : []),
    ...descriptions(member.items?.members),
  ]);
}
for (const id of ["786", "787", "805", "840", "841"]) {
  for (const [label, position] of [["source generation", 0], ["published contract", 1]]) {
    test(`fabric/${id} preserves required string descriptions while allowing null responses (${label})`, () => {
      const contract = contracts(id)[position];
      const variant = contract.response.variants.find((candidate) => candidate.status === (id === "840" ? 201 : 200));
      const found = descriptions(variant.members);
      assert.equal(found.length, 1);
      assert.deepEqual(found[0], { name: "description", type: "string", always_present: true, nullable: true });
    });
    if (["805", "840", "841"].includes(id)) {
      test(`fabric/${id} request descriptions remain optional non-null strings (${label})`, () => {
        const found = descriptions(contracts(id)[position].body.members);
        assert.equal(found.length, 1);
        assert.equal(found[0].type, "string");
        assert.equal(found[0].required, false);
        assert.notEqual(found[0].nullable, true);
      });
    }
  }
}
