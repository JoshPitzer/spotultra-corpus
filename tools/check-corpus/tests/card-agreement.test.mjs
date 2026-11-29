import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editText } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

describe("card-agreement check", () => {
  it("passes when the six cards of each operation agree on every shared key", () => {
    assert.deepEqual(checkFixture("card-agreement"), []);
  });

  it("reports a card whose shared key differs from the first card's", () => {
    const failures = checkFixture("card-agreement", (root) => {
      editText(root, "power-bi/1/search-terms.md", (text) => text.replace("capability: widgets/widget/update", "capability: widgets/widget/patch"));
      editText(root, "onelake/2/evidence.md", (text) => text.replace("is_write: false", "is_write: true"));
    });
    assert.deepEqual(failures, [
      {
        code: "card_field_disagreement",
        file: "power-bi/1/search-terms.md",
        message: 'capability is "widgets/widget/patch", power-bi/1/what-it-does.md has "widgets/widget/update"',
      },
      { code: "card_field_disagreement", file: "onelake/2/evidence.md", message: 'is_write is "true", onelake/2/what-it-does.md has "false"' },
    ]);
  });
});
