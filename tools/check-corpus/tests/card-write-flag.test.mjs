import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cards, editJson, editText } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const markEffect = (folder, effect) => (root) =>
  editJson(root, `${folder}/operation-contract/operation-contract.json`, (contract) => ({ ...contract, effect }));

const markRead = (folder) => markEffect(folder, "read");

const setFlag = (folder, card, from, to) => (root) =>
  editText(root, `${folder}/${card}.md`, (text) => text.replace(`is_write: ${from}`, to));

describe("card-write-flag check", () => {
  it("passes when every card's is_write follows its contract's method", () => {
    assert.deepEqual(checkFixture("card-write-flag"), []);
  });

  it("passes when a read effect makes every card false", () => {
    const failures = checkFixture("card-write-flag", (root) => {
      markRead("power-bi/1")(root);
      cards.forEach((card) => setFlag("power-bi/1", card, "true", "is_write: false")(root));
    });
    assert.deepEqual(failures, []);
  });

  it("reports cards saying true for an operation whose effect is read", () => {
    const failures = checkFixture("card-write-flag", markRead("power-bi/1"));
    assert.deepEqual(codesOf(failures), Array(cards.length).fill("card_write_flag_mismatch"));
    assert.deepEqual(failures[0], {
      code: "card_write_flag_mismatch",
      file: "power-bi/1/what-it-does.md",
      message: 'is_write is "true", expected "false" (PATCH, effect "read")',
    });
  });

  it("reports cards saying false for a GET whose effect is not read", () => {
    const failures = checkFixture("card-write-flag", markEffect("fabric/1", "write"));
    assert.deepEqual(codesOf(failures), Array(cards.length).fill("card_write_flag_mismatch"));
    assert.equal(failures[0].message, 'is_write is "false", expected "true" (GET, effect "write")');
  });

  it("reports a card whose is_write disagrees with its method or is missing", () => {
    const failures = checkFixture("card-write-flag", (root) => {
      setFlag("fabric/1", "evidence", "false", "is_write: true")(root);
      setFlag("onelake/2", "use-cases", "false", "capability: paths/path/list")(root);
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file, failure.message]),
      [
        ["card_write_flag_mismatch", "fabric/1/evidence.md", 'is_write is "true", expected "false" (GET, effect absent)'],
        ["card_write_flag_mismatch", "onelake/2/use-cases.md", 'is_write is absent, expected "false" (GET, effect absent)'],
      ],
    );
  });
});
