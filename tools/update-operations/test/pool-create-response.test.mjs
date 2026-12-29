import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveContract } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
for (const generated of [true, false]) test(`pool-template create accepts a bodyless completed 201 (${generated ? "source" : "published"})`, () => {
  const contract = liveContract("fabric/127", generated, root);
  const variant = contract.response.variants.find((variant) => variant.status === 201);
  assert.equal(variant.root, undefined);
  assert.equal(variant.members, undefined);
  assert.equal(variant.lifecycle.kind, "terminal");
  assert.equal(variant.headers.members.find((header) => header.name === "location").always_present, false);
});
for (const id of ["124", "125", "129", "680"]) test(`fabric/${id} does not promise an ID from the bodyless create`, () => {
  const source = read(`fabric/${id}/operation-contract/operation-contract-value-source.json`);
  function visit(value) {
    if (value && typeof value === "object") {
      assert.notEqual(value.operation, "fabric/127");
      for (const child of Object.values(value)) visit(child);
    }
  }
  visit(source);
});
