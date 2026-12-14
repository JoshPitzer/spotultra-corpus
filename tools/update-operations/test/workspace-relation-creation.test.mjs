import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const source = read("tools/sources/authoring/deployment-lifecycle/actions/git-workspace-relations.json");
const published = read("fabric/728/operation-contract/operation-contract.json");
test("creation source and published input accept only Base and Branch", () => {
  const config = loadConfig();
  const found = findOperation(source, "Fabric", "728", config.authoring.operationKeys);
  const generated = generateContract({ definitions: source.definitions, operation: found.operation, method: found.method, plane: "Fabric", id: "728", executionIdentity: published.execution_identity, rules: config.contract });
  assert.deepEqual(generated.body.members.find((member) => member.name === "relationType").enum.values, ["Base", "Branch"]);
  const member = published.body.members.find((member) => member.name === "relationType");
  assert.equal(member.required, true);
  assert.notEqual(member.enum_ref, 306);
  const enumeration = read(`enum/${member.enum_ref}/enum.json`);
  assert.equal(enumeration.closed, true);
  assert.deepEqual(enumeration.values, ["Base", "Branch"]);
});
test("broader relation vocabulary and permissive response string remain intact", () => {
  assert.deepEqual(read("enum/306/enum.json").values, ["Base", "Branch", "RelatedWorkspace"]);
  assert.deepEqual(source.definitions["gitIntegration.WorkspaceRelationType"].enum, ["Base", "Branch", "RelatedWorkspace"]);
  assert.deepEqual(published.response.variants[0].members.find((member) => member.name === "relationType"), { name: "relationType", type: "string", always_present: true });
});
