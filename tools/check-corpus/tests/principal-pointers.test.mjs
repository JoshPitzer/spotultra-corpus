import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, editText } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const valueSource = (folder) => `${folder}/operation-contract/operation-contract-value-source.json`;

const objectId = { member: "body:principal.id", required: true, kind: "gap", gap: "external:microsoft-entra", basis: "ruling:R-PRINCIPAL" };
const signInName = { member: "body:emailAddress", required: true, kind: "person", basis: "rule" };

const summary = "\n## What it does\n\nGrants access by object ID. PowerBI 1 (`Widgets_Update`) takes a sign-in name.\n";
const entry = (label, text) => `\n## Commonly confused with\n\n### ${label} — Other\n\n${text}\n`;

function pair(root, { capability = true } = {}) {
  editJson(root, valueSource("fabric/1"), (source) => ({ ...source, members: [objectId] }));
  editJson(root, valueSource("power-bi/1"), (source) => ({ ...source, members: [signInName] }));
  editJson(root, "fabric/1/operation-contract/operation-contract.json", (contract) => ({ ...contract, method: "PATCH" }));
  if (capability) editText(root, "fabric/1/what-it-does.md", (text) => text.replace("capability: things/thing/list", "capability: widgets/widget/update"));
}

function record(root, operations = ["power-bi/1"]) {
  editJson(root, valueSource("fabric/1"), (source) => ({ ...source, members: [{ ...objectId, sign_in_name: { for: "User", operations, basis: "ruling:SN-TEST" } }] }));
}

function point(root) {
  editText(root, "fabric/1/what-it-does.md", (text) => text + summary);
  editText(root, "fabric/1/disambiguation.md", (text) => text + entry("PowerBI 1", "It takes a sign-in name."));
  editText(root, "power-bi/1/disambiguation.md", (text) => text + entry("Fabric 1", "This one takes a sign-in name."));
}

describe("principal-pointers check", () => {
  it("passes when no operation pairs an object ID with a sign-in name", () => {
    assert.deepEqual(checkFixture("principal-pointers"), []);
  });

  it("passes when each card of a pair names the other", () => {
    assert.deepEqual(checkFixture("principal-pointers", (root) => { pair(root); point(root); record(root); }), []);
  });

  it("does not pair operations whose capability and path both differ", () => {
    assert.deepEqual(checkFixture("principal-pointers", (root) => pair(root, { capability: false })), []);
  });

  it("pairs operations whose paths are the same change under the configured segment names", () => {
    const failures = checkFixture("principal-pointers", (root) => {
      pair(root, { capability: false });
      record(root);
      editJson(root, "fabric/1/operation-contract/operation-contract.json", (contract) => ({ ...contract, path: "/v1/workspaces/{workspaceId}/roleAssignments" }));
      editJson(root, "power-bi/1/operation-contract/operation-contract.json", (contract) => ({ ...contract, path: "/v1.0/myorg/groups/{groupId}/users" }));
    });
    assert.deepEqual(failures.map((failure) => [failure.code, failure.file]), [
      ["principal_pointer_missing", "fabric/1/what-it-does.md"],
      ["principal_pointer_missing", "fabric/1/disambiguation.md"],
      ["principal_pointer_missing", "power-bi/1/disambiguation.md"],
    ]);
  });

  it("reports a pair whose summary does not name the counterpart and whose cards have no entry for it", () => {
    const failures = checkFixture("principal-pointers", (root) => { pair(root); record(root); });
    assert.deepEqual(failures, [
      { code: "principal_pointer_missing", file: "fabric/1/what-it-does.md", message: "the first paragraph under ## What it does does not name PowerBI 1, which makes the same change and takes a user's sign-in name" },
      { code: "principal_pointer_missing", file: "fabric/1/disambiguation.md", message: "has no entry for PowerBI 1, its counterpart for a principal named by sign-in name" },
      { code: "principal_pointer_missing", file: "power-bi/1/disambiguation.md", message: "has no entry for Fabric 1, its counterpart for a principal named by sign-in name" },
    ]);
  });

  it("reports a pair that the object-ID input does not record, and a recorded counterpart that is not a pair", () => {
    const unrecorded = checkFixture("principal-pointers", (root) => { pair(root); point(root); });
    assert.deepEqual(unrecorded, [
      { code: "principal_pointer_not_recorded", file: "fabric/1/operation-contract/operation-contract-value-source.json", message: "the input that takes the principal's object ID does not record power-bi/1 under sign_in_name, although it makes the same change and takes a user's sign-in name" },
    ]);
    const stray = checkFixture("principal-pointers", (root) => { pair(root); point(root); record(root, ["power-bi/1", "fabric/2"]); });
    assert.deepEqual(stray.map((failure) => [failure.code, failure.file]), [["principal_pointer_not_a_pair", "fabric/1/operation-contract/operation-contract-value-source.json"]]);
  });

  it("reports an entry that does not say which side takes the sign-in name", () => {
    const failures = checkFixture("principal-pointers", (root) => {
      pair(root);
      point(root);
      record(root);
      editText(root, "power-bi/1/disambiguation.md", (text) => text.replace("This one takes a sign-in name.", "Another plane."));
    });
    assert.deepEqual(failures, [
      { code: "principal_pointer_unexplained", file: "power-bi/1/disambiguation.md", message: "the entry for Fabric 1 does not say which of the two takes a sign-in name" },
    ]);
  });
});
