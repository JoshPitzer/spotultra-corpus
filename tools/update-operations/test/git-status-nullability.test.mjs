import assert from "node:assert/strict";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const { contract: published, document: source, generate } = liveOperation("fabric/316", root);
for (const [label, contract] of [["source", generate()], ["published", published]]) test(`Git status keeps a required nullable string workspaceHead (${label})`, () => {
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
