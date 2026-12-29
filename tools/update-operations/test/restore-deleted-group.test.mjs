import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const directory = "power-bi/37/operation-contract";
const { contract: published, generate } = liveOperation("power-bi/37", root);

for (const [label, contract] of [["source", generate()], ["published", published]]) {
  test(`power-bi/37 requires the workspace name and owner email (${label})`, () => {
    assert.equal(contract.body.required, true);
    for (const name of ["name", "emailAddress"]) {
      const field = contract.body.members.find((member) => member.name === name);
      assert.equal(field.type, "string");
      assert.equal(field.required, true, name);
    }
  });
}

test("power-bi/37 requires both values during planning", () => {
  const { members } = read(`${directory}/operation-contract-value-source.json`);
  for (const key of ["body:name", "body:emailAddress"]) {
    assert.equal(members.find((field) => field.member === key)?.required, true, key);
  }
});
