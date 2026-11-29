import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { retire } from "./support/retire.mjs";
import { checkFixture } from "./support/run-check.mjs";

const valueSource = "fabric/1/operation-contract/operation-contract-value-source.json";

const naming = (operation) => (document) => ({
  ...document,
  members: [{ member: "path_parameters:thingId", kind: "identity", source: { operation: "fabric/1", handed_over_by: [{ operation }] } }, { member: "header_parameters:job", kind: "runtime", source: { handled_by: "job", produced_by: operation } }],
});

describe("retired-references check", () => {
  it("passes when live value sources name only live operations", () => {
    const failures = checkFixture("retired-references", (root) => {
      retire(root);
      editJson(root, valueSource, naming("power-bi/1"));
    });
    assert.deepEqual(failures, []);
  });

  it("reports every place a live value source names a retired operation", () => {
    const failures = checkFixture("retired-references", (root) => {
      retire(root);
      editJson(root, valueSource, naming("fabric/2"));
    });
    assert.deepEqual(failures, [
      { code: "retired_operation_named", file: valueSource, message: "members[0].source.handed_over_by[0].operation names the retired operation fabric/2" },
      { code: "retired_operation_named", file: valueSource, message: "members[1].source.produced_by names the retired operation fabric/2" },
    ]);
  });
});
