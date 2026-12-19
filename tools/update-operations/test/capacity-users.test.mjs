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
const index = read("index.json").ids;
const fields = (contract) => contract.response.variants.find((v) => v.status === 200).members.find((m) => m.name === "value").items.members;
const capacityUser = fields(read("power-bi/16/operation-contract/operation-contract.json"));

for (const [provider, plane, id] of [["power-bi", "PowerBI", "75"], ["power-bi", "PowerBI", "9"], ["fabric", "Fabric", "1"]]) {
  const spec = read(index[provider][id].path);
  const published = read(`${provider}/${id}/operation-contract/operation-contract.json`);
  const { operation, method } = findOperation(spec, plane, id, config.authoring.operationKeys);
  const generated = generateContract({ definitions: spec.definitions, operation, method, plane, id, executionIdentity: published.execution_identity, rules: config.contract });
  for (const [label, contract] of [["source", generated], ["published", published]]) {
    test(`${provider}/${id} retains the correct scope for azureResourceId (${label})`, () => {
      const resource = fields(contract).filter((field) => field.name === "azureResourceId");
      if (provider === "power-bi" && id === "75") return assert.deepEqual(resource, []);
      assert.deepEqual(resource, [{ name: "azureResourceId", type: "string", always_present: false }]);
    });
    test(`${provider}/${id} preserves the capacity list's own user fields (${label})`, () => {
      const users = fields(contract).filter((member) => member.name === "users");
      if (provider === "fabric") return assert.deepEqual(users, []);
      assert.equal(users.length, 1);
      assert.equal(users[0].always_present, false);
      assert.equal(users[0].type, "array");
      assert.equal(users[0].items.type, "object");
      const members = users[0].items.members;
      assert.ok(members.every((member) => member.always_present === false));
      assert.deepEqual(members.map(({ name, type }) => [name, type]), capacityUser.map(({ name, type }) => [name, type]));
      if (label === "published") assert.deepEqual(members, capacityUser.map((member) => ({ ...member, always_present: false })));
      assert.ok(contract.response.variants.find((v) => v.status === 200).nullable_containers.includes("value[].users[].profile"));
    });
  }
}

test("the admin capacity list resolves Azure resource IDs the same way as Fabric", () => {
  const condition = (id) => read(`${id}/operation-contract/operation-contract-value-source.json`).lists[0].conditions
    .find((entry) => entry.member === "response:value[].azureResourceId");
  const admin = condition("power-bi/9");
  assert.equal(admin.compare, "identity");
  assert.equal(admin.resource.gap, "external:azure-resource-manager");
  assert.deepEqual(admin, condition("fabric/1"));
  assert.equal(condition("power-bi/75"), undefined);
});
