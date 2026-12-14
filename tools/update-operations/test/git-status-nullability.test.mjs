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
const source = read("tools/sources/authoring/deployment-lifecycle/actions/git-sync.json");
const published = read("fabric/316/operation-contract/operation-contract.json");
const found = findOperation(source, "Fabric", "316", config.authoring.operationKeys);
const generated = generateContract({ definitions: source.definitions, operation: found.operation, method: found.method, plane: "Fabric", id: "316", executionIdentity: published.execution_identity, rules: config.contract });
for (const [label, contract] of [["source", generated], ["published", published]]) test(`Git status keeps a required nullable string workspaceHead (${label})`, () => {
  const members = contract.response.variants.find((variant) => variant.status === 200).members;
  assert.deepEqual(members.find((member) => member.name === "workspaceHead"), { name: "workspaceHead", type: "string", always_present: true, nullable: true });
  const remote = members.find((member) => member.name === "remoteCommitHash");
  assert.equal(remote.always_present, true);
  assert.notEqual(remote.nullable, true);
  assert.equal(members.find((member) => member.name === "changes").always_present, true);
});
test("write and initialization schemas are not made nullable by the status correction", () => {
  for (const [name, definition] of Object.entries(source.definitions)) {
    if (name === "gitIntegration.GitStatusResponse") continue;
    const head = definition.properties?.workspaceHead;
    if (head) assert.notEqual(head["x-nullable"], true, name);
  }
});
