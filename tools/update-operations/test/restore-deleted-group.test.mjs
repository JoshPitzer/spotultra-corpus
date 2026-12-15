import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const directory = "power-bi/37/operation-contract";
const published = read(`${directory}/operation-contract.json`);
const document = read(read("index.json").ids["power-bi"]["37"].path);
const config = loadConfig();
const { operation, method } = findOperation(document, "PowerBI", "37", config.authoring.operationKeys);
const generated = generateContract({
  definitions: document.definitions, operation, method, plane: "PowerBI", id: "37",
  executionIdentity: published.execution_identity, rules: config.contract,
});

for (const [label, contract] of [["source", generated], ["published", published]]) {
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
