import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const setMembers = (folder, members) => (root) =>
  editJson(root, `${folder}/operation-contract/operation-contract-value-directory.json`, (document) => ({ ...document, members }));

describe("value-directory check", () => {
  it("passes when every record's member resolves in the contract", () => {
    const failures = checkFixture("value-directory", (root) => {
      setMembers("power-bi/1", [
        { member: "path_parameters:widgetId", instruction: "Use the widget." },
        { member: "body:settings.mode", instruction: "Use the mode." },
        { member: "body:options.level", instruction: "Use the level." },
      ])(root);
      setMembers("fabric/2", [{ member: "query_parameters:beta", instruction: "Use true." }])(root);
    });
    assert.deepEqual(failures, []);
  });

  it("reports a member that does not resolve in the contract", () => {
    const failures = checkFixture("value-directory", setMembers("power-bi/1", [{ member: "path_parameters:widgetKey", instruction: "x" }]));
    assert.deepEqual(failures, [
      {
        code: "value_directory_member_unknown",
        file: "power-bi/1/operation-contract/operation-contract-value-directory.json",
        message: "members[0] path_parameters:widgetKey does not resolve in the contract",
      },
    ]);
  });

  it("reports members that are not a list and a record without a member", () => {
    const failures = checkFixture("value-directory", (root) => {
      setMembers("fabric/1", {})(root);
      setMembers("onelake/1", [{ instruction: "x" }])(root);
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.message]),
      [
        ["value_directory_malformed", "members is not a list"],
        ["value_directory_malformed", "members[0] has no member"],
      ],
    );
  });
});
