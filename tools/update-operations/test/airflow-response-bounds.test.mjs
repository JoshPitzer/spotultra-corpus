import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const { contract: published, generate } = liveOperation("fabric/133", root);
for (const [label, contract] of [["source", generate()], ["published", published]]) test(`starter compute response permits three integer nodes (${label})`, () => {
  const members = contract.response.variants[0].members;
  for (const name of ["computeScalability.minNodeCount", "computeScalability.maxNodeCount"]) {
    const member = members.find((entry) => entry.name === name);
    assert.equal(member.minimum, 3);
    assert.equal(member.type, "integer");
    assert.equal(member.format, "int32");
    assert.equal(member.always_present, false);
  }
});
test("custom pool creation retains its independent minimum-five inputs", () => {
  const source = read("tools/sources/authoring/apache-airflow-job/actions/pool-templates.json");
  for (const member of Object.values(source.definitions["apacheAirflowJob.ComputeScalability"].properties)) assert.equal(member.minimum, 5);
  const inputs = read("fabric/127/operation-contract/operation-contract.json").body.members.filter((entry) => /^computeScalability\./.test(entry.name));
  assert.equal(inputs.length, 2);
  for (const member of inputs) assert.equal(member.minimum, 5);
});
