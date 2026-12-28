import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cards, editText } from "./support/fixture-corpus.mjs";
import { retire } from "./support/retire.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const replaceInCard = (file, from, to) => (root) => editText(root, file, (text) => text.replace(from, to));

const replaceInCards = (folder, from, to) => (root) => cards.forEach((card) => replaceInCard(`${folder}/${card}.md`, from, to)(root));

describe("cards check", () => {
  it("passes when every card's front matter agrees with its folder and contract", () => {
    assert.deepEqual(checkFixture("cards"), []);
  });

  it("checks the front matter of a retired operation's cards against its kept contract", () => {
    assert.deepEqual(checkFixture("cards", (root) => retire(root)), []);
    const failures = checkFixture("cards", (root) => {
      retire(root);
      replaceInCard("fabric/2/what-it-does.md", "operation_id: Things_ListBeta", "operation_id: Things_List")(root);
    });
    assert.deepEqual(failures.map((failure) => [failure.code, failure.file]), [["card_field_mismatch", "fabric/2/what-it-does.md"]]);
  });

  it("reports front matter that disagrees on plane, id, operation or document, or an unquoted id", () => {
    const failures = checkFixture("cards", (root) => {
      replaceInCard("fabric/1/use-cases.md", "plane: Fabric", "plane: OneLake")(root);
      replaceInCard("fabric/2/evidence.md", 'spotultra_id: "2"', 'spotultra_id: "1"')(root);
      replaceInCard("power-bi/1/what-it-does.md", "operation_id: Widgets_Update", "operation_id: Widgets_Get")(root);
      replaceInCard("onelake/1/when-to-use.md", "document: when-to-use", "document: use-cases")(root);
      replaceInCard("onelake/2/use-cases.md", 'spotultra_id: "2"', "spotultra_id: 2")(root);
    });
    assert.deepEqual(
      failures.map((failure) => [failure.file, failure.message]),
      [
        ["fabric/1/use-cases.md", 'plane is "OneLake", expected "Fabric"'],
        ["fabric/2/evidence.md", 'spotultra_id is "\\"1\\"", expected "\\"2\\""'],
        ["power-bi/1/what-it-does.md", 'operation_id is "Widgets_Get", expected "Widgets_Update"'],
        ["onelake/1/when-to-use.md", 'document is "use-cases", expected "when-to-use"'],
        ["onelake/2/use-cases.md", 'spotultra_id is "2", expected "\\"2\\""'],
      ],
    );
  });

  it("reports a method or host that differs from the contract's in every card", () => {
    const failures = checkFixture("cards", (root) => {
      replaceInCards("fabric/1", "method: GET", "method: DELETE")(root);
      replaceInCard("onelake/2/search-terms.md", "host: api.example.test", "host: api.other.test")(root);
    });
    assert.deepEqual(codesOf(failures), Array(cards.length + 1).fill("card_field_mismatch"));
    assert.equal(failures[0].message, 'method is "DELETE", expected "GET"');
    assert.deepEqual(failures.at(-1), {
      code: "card_field_mismatch",
      file: "onelake/2/search-terms.md",
      message: 'host is "api.other.test", expected "api.example.test"',
    });
  });

  it("reports a card whose keys are missing, extra or out of order", () => {
    const failures = checkFixture("cards", (root) => {
      replaceInCard("fabric/2/use-cases.md", "host: api.example.test\n", "")(root);
      replaceInCard("power-bi/1/evidence.md", "is_write: true\n", "is_write: true\nowner: me\n")(root);
      replaceInCard("onelake/1/disambiguation.md", "method: GET\npath: /{workspace}/{item}", "path: /{workspace}/{item}\nmethod: GET")(root);
    });
    assert.deepEqual(codesOf(failures), ["card_keys_mismatch", "card_field_mismatch", "card_keys_mismatch", "card_keys_mismatch"]);
    assert.match(failures[0].message, /^keys are \["plane","spotultra_id","operation_id","capability","method","path","is_write","document"\]/);
  });

  it("accepts an optional key only at the end of the card that may carry it", () => {
    const note = "note: Permanent.\n";
    assert.deepEqual(checkFixture("cards", replaceInCard("fabric/1/what-it-does.md", "document: what-it-does\n", `document: what-it-does\n${note}`)), []);
    const failures = checkFixture("cards", (root) => {
      replaceInCard("fabric/1/evidence.md", "document: evidence\n", `document: evidence\n${note}`)(root);
      replaceInCard("fabric/2/what-it-does.md", "document: what-it-does\n", `${note}document: what-it-does\n`)(root);
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file]),
      [
        ["card_keys_mismatch", "fabric/1/evidence.md"],
        ["card_keys_mismatch", "fabric/2/what-it-does.md"],
      ],
    );
  });

  it("reports an optional key that is blank, runs over more than one line or stands twice", () => {
    const failures = checkFixture("cards", (root) => {
      replaceInCard("fabric/1/what-it-does.md", "document: what-it-does\n", "document: what-it-does\nnote:  \n")(root);
      replaceInCard("fabric/2/what-it-does.md", "document: what-it-does\n", "document: what-it-does\nnote: Permanent.\nSave it first.\n")(root);
      replaceInCard("onelake/1/what-it-does.md", "document: what-it-does\n", "document: what-it-does\nnote: Permanent.\nnote: Save it first.\n")(root);
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file, failure.message]),
      [
        ["card_optional_blank", "fabric/1/what-it-does.md", "note is blank"],
        ["card_front_matter_invalid", "fabric/2/what-it-does.md", "no well-formed front matter"],
        ["card_front_matter_invalid", "onelake/1/what-it-does.md", "no well-formed front matter"],
      ],
    );
  });

  it("reports a capability that is absent, quoted or not domain/area/action", () => {
    const failures = checkFixture("cards", (root) => {
      replaceInCards("fabric/1", "capability: things/thing/list\n", "")(root);
      replaceInCard("power-bi/1/what-it-does.md", "capability: widgets/widget/update", "capability: widgets/update")(root);
      replaceInCard("onelake/2/when-to-use.md", "capability: paths/path/list", 'capability: "paths/path/list"')(root);
    });
    assert.deepEqual(
      failures.filter((failure) => failure.code === "card_capability_invalid").map((failure) => [failure.file, failure.message]),
      [
        ...cards.map((card) => [`fabric/1/${card}.md`, "capability is absent, expected domain/area/action"]),
        ["power-bi/1/what-it-does.md", 'capability is "widgets/update", expected domain/area/action'],
        ["onelake/2/when-to-use.md", 'capability is "\\"paths/path/list\\"", expected domain/area/action'],
      ],
    );
  });

  it("reports a card without front matter or with CRLF line endings", () => {
    const failures = checkFixture("cards", (root) => {
      replaceInCard("fabric/1/evidence.md", /^---\n/, "")(root);
      editText(root, "onelake/1/search-terms.md", (text) => text.replaceAll("\n", "\r\n"));
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file]),
      [
        ["card_front_matter_invalid", "fabric/1/evidence.md"],
        ["card_front_matter_invalid", "onelake/1/search-terms.md"],
      ],
    );
  });
});
