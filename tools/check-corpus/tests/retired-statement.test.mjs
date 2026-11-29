import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editText } from "./support/fixture-corpus.mjs";
import { marker, retire, statement } from "./support/retire.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

describe("retired-statement check", () => {
  it("passes when the first paragraph names every replacement", () => {
    assert.deepEqual(checkFixture("retired-statement", (root) => retire(root)), []);
  });

  it("passes a retired operation with no replacement whose paragraph names none", () => {
    const failures = checkFixture("retired-statement", (root) => retire(root, "fabric/2", { removed_on: null, evidence: "Gone.", no_replacement: { reason: "No successor is published." } }));
    assert.deepEqual(failures, []);
  });

  it("reports a retired operation with no paragraph under the heading", () => {
    const failures = checkFixture("retired-statement", (root) => {
      retire(root);
      editText(root, "fabric/2/what-it-does.md", (text) => text.replace("## What it does", "## What it did"));
    });
    assert.deepEqual(failures, [{ code: "retired_statement_missing", file: "fabric/2/what-it-does.md", message: "has no paragraph under ## What it does" }]);
  });

  it("reports a replacement the first paragraph does not name, even when a later one does", () => {
    const failures = checkFixture("retired-statement", (root) => {
      retire(root, "fabric/2", marker({ replaced_by: [{ operation: "fabric/1" }, { operation: "power-bi/1" }] }));
      editText(root, "fabric/2/what-it-does.md", (text) => text.replace("More detail follows.", "Or power-bi/1."));
    });
    assert.deepEqual(codesOf(failures), ["retired_statement_replacement_unnamed"]);
    assert.match(failures[0].message, /does not name power-bi\/1$/);
  });

  it("does not take a longer id for the replacement", () => {
    const failures = checkFixture("retired-statement", (root) => {
      retire(root);
      editText(root, "fabric/2/what-it-does.md", (text) => text.replace(statement, "Retired: use fabric/10 instead."));
    });
    assert.deepEqual(codesOf(failures), ["retired_statement_replacement_unnamed"]);
  });
});
