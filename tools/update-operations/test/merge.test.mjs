import assert from "node:assert/strict";
import { test } from "node:test";
import { mergeContracts, mergeDocuments } from "../lib/merge.mjs";
import { config } from "./support/fixture.mjs";

const member = (name, extra = {}) => ({ name, type: "string", always_present: false, ...extra });
const outcome = () => ({ conflicts: [], notes: [] });

test("applies an upstream change and keeps a corpus edit elsewhere", () => {
  const existing = { members: [member("id", { always_present: true }), member("secret", { sensitivity: { kind: "credential", when: "always" } })] };
  const before = { members: [member("id"), member("secret")] };
  const after = { members: [member("id"), member("secret"), member("logicalId")] };
  const result = outcome();
  const merged = mergeContracts(existing, before, after, result, config.contract);
  assert.deepEqual(result.conflicts, []);
  assert.deepEqual(merged.members.map((entry) => entry.name), ["id", "secret", "logicalId"]);
  assert.equal(merged.members[0].always_present, true);
  assert.deepEqual(merged.members[1].sensitivity, { kind: "credential", when: "always" });
});

test("reports a value changed both upstream and in the corpus", () => {
  const result = outcome();
  mergeContracts({ status: 200, root: { type: "array" } }, { status: 200, root: { type: "object" } }, { status: 200, root: { type: "string" } }, result, config.contract);
  assert.deepEqual(result.conflicts, [{ path: ".root.type", reason: "changed upstream and edited in the corpus" }]);
});

test("chooses each case's outcome from the configured policy", () => {
  const result = outcome();
  const merged = mergeContracts({ members: [member("kept", { sensitivity: { kind: "secret" } })] }, { members: [member("kept"), member("gone")] }, { members: [member("gone", { type: "integer" })] }, result, config.contract);
  assert.deepEqual(merged.members.map((entry) => entry.name), []);
  assert.deepEqual(result.notes, [{ path: ".members[name:\"gone\"]", reason: "changed upstream but absent from the corpus", kept: "corpus" }, { path: ".members[name:\"kept\"]", reason: "removed upstream but edited in the corpus", kept: "upstream" }]);
});

test("keeps an enum reference when upstream only changes enum values", () => {
  const merged = mergeContracts({ name: "state", enum_ref: 7 }, { name: "state", enum: { values: ["A"] } }, { name: "state", enum: { values: ["A", "B"] } }, outcome(), config.contract);
  assert.equal(merged.enum_ref, 7);
});

test("takes upstream text in a spec document and refuses other double edits", () => {
  const result = outcome();
  const merged = mergeDocuments({ description: "corpus", type: "integer" }, { description: "base", type: "string" }, { description: "new", type: "number" }, "schema", result, config.authoring);
  assert.equal(merged.description, "new");
  assert.equal(result.notes.length, 1);
  assert.deepEqual(result.conflicts.map((conflict) => conflict.path), ["schema.type"]);
});
