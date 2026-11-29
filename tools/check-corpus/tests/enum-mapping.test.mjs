import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const widgetContract = "power-bi/1/operation-contract/operation-contract.json";

const addModesMember = (root) =>
  editJson(root, widgetContract, (contract) => ({
    ...contract,
    body: { ...contract.body, members: [...contract.body.members, { name: "modes", type: "array", required: false, items: { type: "string", enum_ref: 2 } }] },
  }));

const addUsage = (file, usage) => (root) =>
  editJson(root, file, (mapping) => ({ ...mapping, usage: [...mapping.usage, usage] }));

const setDirectoryMembers = (folder, members) => (root) =>
  editJson(root, `${folder}/operation-contract/operation-contract-value-directory.json`, (document) => ({ ...document, members }));

describe("enum-mapping check", () => {
  it("passes when every enum_ref is listed in its enum's usage", () => {
    assert.deepEqual(checkFixture("enum-mapping"), []);
  });

  it("passes when array items and value directory records are listed under their member", () => {
    const failures = checkFixture("enum-mapping", (root) => {
      addModesMember(root);
      addUsage("enum/2/mapping.json", { plane_id: "power-bi/1", member: "body:modes[]" })(root);
      setDirectoryMembers("power-bi/1", [
        { member: "body:settings.mode", instruction: "Use the mode.", enum_ref: 2 },
        { member: "body:modes", instruction: "Use the modes.", enum_ref: 2 },
      ])(root);
    });
    assert.deepEqual(failures, []);
  });

  it("reports a contract member whose enum usage omits the operation", () => {
    const failures = checkFixture("enum-mapping", (root) =>
      editJson(root, "enum/1/mapping.json", (mapping) => ({ ...mapping, usage: mapping.usage.slice(0, 1) })),
    );
    assert.deepEqual(failures, [
      {
        code: "enum_mapping_member_unlisted",
        file: "enum/1/mapping.json",
        message: "fabric/2/operation-contract/operation-contract.json response.variants[0].members[0].items.members[1].enum_ref is not listed in usage",
      },
    ]);
  });

  it("reports array items whose enum usage omits the member", () => {
    const failures = checkFixture("enum-mapping", addModesMember);
    assert.deepEqual(codesOf(failures), ["enum_mapping_member_unlisted"]);
    assert.equal(failures[0].file, "enum/2/mapping.json");
    assert.match(failures[0].message, /body\.members\[2\]\.items\.enum_ref/);
  });

  it("reports a value directory record whose member is not listed", () => {
    const failures = checkFixture(
      "enum-mapping",
      setDirectoryMembers("fabric/1", [{ member: "query_parameters:kind", instruction: "Use the kind.", enum_ref: 1 }]),
    );
    assert.deepEqual(failures, [
      {
        code: "enum_mapping_member_unlisted",
        file: "enum/1/mapping.json",
        message: "fabric/1/operation-contract/operation-contract-value-directory.json members[0].enum_ref is not listed in usage",
      },
    ]);
  });
});
