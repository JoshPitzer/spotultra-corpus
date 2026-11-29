import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const addUsage = (file, usage) => (root) =>
  editJson(root, file, (mapping) => ({ ...mapping, usage: [...mapping.usage, usage] }));

describe("enum-usage check", () => {
  it("passes when every usage names an operation member carrying the enum", () => {
    assert.deepEqual(checkFixture("enum-usage"), []);
  });

  it("reports a usage naming an operation the index does not hold", () => {
    const failures = checkFixture("enum-usage", addUsage("enum/1/mapping.json", { plane_id: "fabric/40", member: "response:state" }));
    assert.deepEqual(codesOf(failures), ["enum_usage_operation_unknown"]);
  });

  it("reports a usage naming a member the contract does not have", () => {
    const failures = checkFixture("enum-usage", addUsage("enum/1/mapping.json", { plane_id: "fabric/1", member: "response:value[].status" }));
    assert.deepEqual(codesOf(failures), ["enum_usage_member_unknown"]);
  });

  it("reports a usage naming a member that carries another enum", () => {
    const failures = checkFixture("enum-usage", addUsage("enum/1/mapping.json", { plane_id: "power-bi/1", member: "body:settings.mode" }));
    assert.deepEqual(codesOf(failures), ["enum_usage_member_mismatch"]);
  });

  it("reports a malformed usage entry", () => {
    const failures = checkFixture("enum-usage", addUsage("enum/2/mapping.json", { member: "body:settings.mode" }));
    assert.deepEqual(codesOf(failures), ["enum_usage_malformed"]);
  });

  it("reports usage that is not a list", () => {
    const failures = checkFixture("enum-usage", (root) => editJson(root, "enum/2/mapping.json", (mapping) => ({ ...mapping, usage: {} })));
    assert.deepEqual(failures, [{ code: "enum_mapping_malformed", file: "enum/2/mapping.json", message: "usage is not a list" }]);
  });

  it("reports a usage entry that repeats an earlier one", () => {
    const failures = checkFixture("enum-usage", addUsage("enum/1/mapping.json", { plane_id: "fabric/1", member: "response:value[].state" }));
    assert.deepEqual(failures, [
      { code: "enum_usage_repeated", file: "enum/1/mapping.json", message: "usage 2 repeats fabric/1 response:value[].state of usage 0" },
    ]);
  });
});
