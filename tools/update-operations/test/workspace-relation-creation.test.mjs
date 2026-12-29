import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveOperation } from "./support/live-operations.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const { contract: published, document: source, generate } = liveOperation("fabric/728", root);
test("creation source and published input accept only Base and Branch", () => {
  assert.deepEqual(generate().body.members.find((member) => member.name === "relationType").enum.values, ["Base", "Branch"]);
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
