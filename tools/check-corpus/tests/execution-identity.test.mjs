import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

describe("execution-identity check", () => {
  it("passes when every execution identity file agrees with its contract", () => {
    assert.deepEqual(checkFixture("execution-identity"), []);
  });

  it("reports an operation or execution identity that differs from the contract's", () => {
    const failures = checkFixture("execution-identity", (root) => {
      editJson(root, "fabric/1/execution-identity.json", (document) => ({ ...document, operation: "Things_Get" }));
      editJson(root, "power-bi/1/execution-identity.json", (document) => ({ ...document, execution_identity: "delegated_only" }));
    });
    assert.deepEqual(failures, [
      { code: "execution_identity_mismatch", file: "fabric/1/execution-identity.json", message: 'operation is "Things_Get", the contract has "Things_List"' },
      {
        code: "execution_identity_mismatch",
        file: "power-bi/1/execution-identity.json",
        message: 'execution_identity is "delegated_only", the contract has "either"',
      },
    ]);
  });
});
