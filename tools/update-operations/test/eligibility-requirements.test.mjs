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
function contract(id, generated) {
  const published = read(`fabric/${id}/operation-contract/operation-contract.json`);
  if (!generated) return published;
  const source = read(index.ids.fabric[id].path);
  const found = findOperation(source, "Fabric", id, config.authoring.operationKeys);
  return generateContract({ definitions: source.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id, executionIdentity: published.execution_identity, rules: config.contract });
}
for (const generated of [true, false]) {
  test(`Airflow settings require triggerers and both arrays, which may be empty (${generated ? "source" : "published"})`, () => {
    const members = contract("139", generated).body.members;
    for (const name of ["environmentVariables", "airflowConfigurationOverrides"]) {
      const member = members.find((member) => member.name === name);
      assert.equal(member.type, "array");
      assert.equal(member.required, true);
      assert.equal(member.min_items, undefined);
    }
    assert.equal(members.find((member) => member.name === "triggerers").required, true);
  });
  test(`Share initialization requires at least one policy (${generated ? "source" : "published"})`, () => {
    const member = contract("907", generated).body.members.find((member) => member.name === "sharePolicies");
    assert.equal(member.required, true);
    assert.equal(member.min_items, 1);
  });
}
for (const id of ["292", "293"]) test(`fabric/${id} excludes only the refused public destination type`, () => {
  const source = read(`fabric/${id}/operation-contract/operation-contract-value-source.json`);
  const member = source.members.find((member) => member.member === "path_parameters:destinationId");
  assert.deepEqual(member.records.excludes, [{ member: "response:destinations[].type", values: ["CustomEndpoint"] }]);
  assert.equal(member.records.requires, undefined);
  assert.equal(member.source.operation, "fabric/301");
});
test("Copilot billing identities and holder lists are limited to eligible families", () => {
  const source = read("fabric/558/operation-contract/operation-contract-value-source.json");
  const member = source.members.find((member) => member.member === "body:itemIdForBilling");
  assert.deepEqual(member.records.requires, [{ member: "response:value[].type", values: ["Eventhouse", "KQLDashboard", "KQLQueryset"] }]);
  assert.deepEqual(member.source.held_by.map((holder) => holder.operation), ["fabric/278", "fabric/385", "fabric/403"]);
  assert.ok(member.source.handed_over_by.every((handover) => (handover.unbound ?? []).length > 0));
  assert.ok(read("enum/8/enum.json").values.includes("KQLDatabase"));
});
