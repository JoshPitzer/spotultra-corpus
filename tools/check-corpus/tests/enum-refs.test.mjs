import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, removePath } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

describe("enum-refs check", () => {
  it("passes when every enum_ref names an enum", () => {
    assert.deepEqual(checkFixture("enum-refs"), []);
  });

  it("reports an enum_ref in a contract that names no enum", () => {
    const failures = checkFixture("enum-refs", (root) => removePath(root, "enum/2"));
    assert.deepEqual(codesOf(failures), ["enum_ref_unknown", "enum_ref_unknown"]);
    assert.match(failures[0].message, /^enum_ref 2 at body\.members\[0\]\.members\[0\]/);
  });

  it("reports an enum_ref in a value directory that names no enum", () => {
    const failures = checkFixture("enum-refs", (root) =>
      editJson(root, "fabric/2/operation-contract/operation-contract-value-directory.json", (document) => ({
        ...document,
        members: [{ member: "query_parameters:kind", enum_ref: 40 }],
      })),
    );
    assert.deepEqual(codesOf(failures), ["enum_ref_unknown"]);
  });

  it("reports a contract member whose type differs from its enum's", () => {
    const failures = checkFixture("enum-refs", (root) => {
      editJson(root, "enum/2/enum.json", (document) => ({ ...document, type: "integer" }));
      editJson(root, "fabric/2/operation-contract/operation-contract-value-directory.json", (document) => ({
        ...document,
        members: [{ member: "query_parameters:beta", instruction: "x", enum_ref: 1 }],
      }));
    });
    assert.deepEqual(failures, [
      {
        code: "enum_ref_type_mismatch",
        file: "power-bi/1/operation-contract/operation-contract.json",
        message: 'body.members[0].members[0].enum_ref is type "string", enum 2 is type "integer"',
      },
      {
        code: "enum_ref_type_mismatch",
        file: "power-bi/1/operation-contract/operation-contract.json",
        message: 'body.members[1].enum_ref is type "string", enum 2 is type "integer"',
      },
    ]);
  });
});
