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
  return [generateContract({ definitions: source.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id, executionIdentity: published.execution_identity, rules: config.contract }), published];
}
for (const id of ["480", "481", "482", "484", "485"]) {
  for (const [label, position] of [["source generation", 0], ["published contract", 1]]) {
    test(`fabric/${id} allows unnamed outputs while preserving required typed input signatures (${label})`, () => {
      let members = contracts(id)[position].response.variants.find((variant) => variant.status === 200).members;
      if (id === "482") members = members.find((member) => member.name === "value").items.members;
      const prefix = ["480", "481"].includes(id) ? "defaultVersionInfo." : "";
      const input = members.find((member) => member.name === `${prefix}inputSignature`).items.members;
      const output = members.find((member) => member.name === `${prefix}outputSignature`).items.members;
      assert.deepEqual(output.find((member) => member.name === "name"), { name: "name", type: "string", always_present: true, nullable: true });
      assert.deepEqual(input.find((member) => member.name === "name"), { name: "name", type: "string", always_present: true });
      for (const signature of [input, output]) {
        assert.deepEqual(signature.find((member) => member.name === "type"), { name: "type", type: "string", always_present: true });
        assert.deepEqual(signature.find((member) => member.name === "required"), { name: "required", type: "boolean", always_present: true });
      }
    });
  }
}
