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
const response = (id, generated) => contract(id, generated).response.variants.find((variant) => variant.status === 200);
for (const generated of [true, false]) {
  test(`sharing-link removal exposes the actual singular collection (${generated ? "source" : "published"})`, () => {
    const members = response("87", generated).members;
    assert.equal(members.some((member) => member.name === "itemsRemoveSharingLinksStatus"), false);
    const list = members.find((member) => member.name === "itemRemoveSharingLinksStatus");
    assert.equal(list.type, "array");
    assert.deepEqual(list.items.members.map((member) => member.name), ["status", "id", "type"]);
    if (!generated) assert.equal(list.items.members.find((member) => member.name === "type").enum_ref, 8);
  });
  for (const id of ["631", "663"]) test(`fabric/${id} exposes returned audit settings (${generated ? "source" : "published"})`, () => {
    const members = response(id, generated).members;
    for (const [name, type] of [["state", "string"], ["retentionDays", "integer"], ["auditActionsAndGroups", "array"]]) {
      const member = members.find((member) => member.name === name);
      assert.equal(member.type, type);
      assert.equal(member.always_present, true);
    }
    assert.equal(members.find((member) => member.name === "auditActionsAndGroups").items.type, "string");
  });
  test(`restore-point PATCH is sparse while GET remains full (${generated ? "source" : "published"})`, () => {
    const variant = response("672", generated);
    assert.equal(variant.members.find((member) => member.name === "displayName").nullable, true);
    assert.equal(variant.members.find((member) => member.name === "displayName").always_present, true);
    assert.equal(variant.members.find((member) => member.name === "creationMode").always_present, false);
    assert.ok(variant.nullable_containers.includes("creationDetails"));
    const get = response("671", generated);
    assert.equal(get.members.find((member) => member.name === "creationMode").always_present, true);
    assert.notEqual(get.members.find((member) => member.name === "displayName").nullable, true);
  });
  test(`publish returns concrete model identity without request-reference branches (${generated ? "source" : "published"})`, () => {
    const variant = response("895", generated);
    for (const name of ["semanticModel.id", "semanticModel.workspaceId"]) {
      assert.deepEqual(variant.members.find((member) => member.name === name), { name, type: "string", always_present: true, format: "uuid" });
    }
    assert.equal(variant.members.some((member) => ["semanticModel.referenceType", "semanticModel.itemId", "semanticModel.variableReference"].includes(member.name)), false);
    assert.ok(!(variant.discriminators ?? []).some((entry) => entry.path.startsWith("semanticModel.")));
    assert.equal(variant.members.find((member) => member.name === "warnings").type, "array");
  });
}
test("publish retains the earlier corrected data-array identity lookup", () => {
  const source = read("fabric/895/operation-contract/operation-contract-value-source.json");
  assert.equal(source.members.find((member) => member.member === "path_parameters:semanticViewName").source.records, "response:data[]");
});
