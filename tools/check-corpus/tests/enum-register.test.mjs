import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, editText, writeJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const register = "enum/index-enum.md";

const firstRow = "| 1 | State 01 | string | false | 1 | 2 | 2 | active |";

const secondRow = "| 2 | Mode 02 | string | true | 1 | 1 | 2 | active |";

const replaceInRegister = (from, to) => (root) => editText(root, register, (text) => text.replace(from, to));

const messagesOf = (failures) => failures.map((failure) => failure.message);

describe("enum-register check", () => {
  it("passes when the register has one agreeing row per enum", () => {
    assert.deepEqual(checkFixture("enum-register"), []);
  });

  it("passes when Members counts every usage entry, including two for one operation", () => {
    const failures = checkFixture("enum-register", (root) => {
      editJson(root, "enum/2/mapping.json", (mapping) => ({ ...mapping, usage: [...mapping.usage, { plane_id: "power-bi/1", member: "body:settings" }] }));
      replaceInRegister(secondRow, "| 2 | Mode 02 | string | true | 1 | 1 | 3 | active |")(root);
    });
    assert.deepEqual(failures, []);
  });

  it("reports a Members cell that differs from the number of usage entries", () => {
    const failures = checkFixture("enum-register", replaceInRegister(secondRow, secondRow.replace("| 1 | 2 |", "| 1 | 7 |")));
    assert.deepEqual(failures, [
      { code: "enum_register_cell_mismatch", file: register, message: 'line 6, enum 2: Members is "7", expected "2"' },
    ]);
  });

  it("reports a header that differs from the configured columns", () => {
    const failures = checkFixture("enum-register", replaceInRegister("| Members | Status |", "| Members | State |"));
    assert.deepEqual(codesOf(failures), ["enum_register_header_mismatch"]);
  });

  it("reports a register with no table", () => {
    const failures = checkFixture("enum-register", (root) => editText(root, register, () => "# The enum register\n"));
    assert.deepEqual(messagesOf(failures), [
      'header is absent, expected ["id","Name","Type","Closed","Values","plane/ids","Members","Status"]',
    ]);
  });

  it("reports rows with the wrong number of cells or a non-numeric id", () => {
    const failures = checkFixture("enum-register", (root) => {
      replaceInRegister(firstRow, "| one | State 01 | string | false | 1 | 2 | 2 | active |")(root);
      replaceInRegister(secondRow, "| 2 | Mode 02 | string | true | 1 | 1 | 2 |")(root);
    });
    assert.deepEqual(codesOf(failures), [
      "enum_register_row_malformed",
      "enum_register_row_malformed",
      "enum_register_row_missing",
      "enum_register_row_missing",
    ]);
  });

  it("reports a repeated row and a row naming no enum folder", () => {
    const failures = checkFixture("enum-register", (root) =>
      editText(root, register, (text) => `${text}${firstRow}\n| 9 | Kind 09 | string | true | 1 | 0 | 0 | retired |\n`),
    );
    assert.deepEqual(messagesOf(failures), ["line 7 repeats enum 1, first at line 5", "line 8 names enum 9, which has no folder"]);
    assert.deepEqual(codesOf(failures), ["enum_register_row_duplicate", "enum_register_row_unknown"]);
  });

  it("reports an enum folder without a row", () => {
    const failures = checkFixture("enum-register", (root) => {
      writeJson(root, "enum/3/enum.json", { document: "enum", id: 3, name: "Kind 03", type: "string", closed: true, values: ["A"] });
      writeJson(root, "enum/3/mapping.json", { document: "enum-mapping", id: 3, usage: [] });
    });
    assert.deepEqual(failures, [{ code: "enum_register_row_missing", file: register, message: "enum 3 has no row" }]);
  });

  it("reports every derived cell that disagrees with the enum's files", () => {
    const failures = checkFixture("enum-register", (root) => {
      replaceInRegister(firstRow, "| 1 | State 1 | integer | true | 3 | 1 | 5 | retired |")(root);
      editJson(root, "enum/2/mapping.json", (mapping) => ({ ...mapping, usage: [] }));
    });
    assert.deepEqual(codesOf(failures), Array(10).fill("enum_register_cell_mismatch"));
    assert.deepEqual(messagesOf(failures), [
      'line 5, enum 1: Name is "State 1", expected "State 01"',
      'line 5, enum 1: Type is "integer", expected "string"',
      'line 5, enum 1: Closed is "true", expected "false"',
      'line 5, enum 1: Values is "3", expected "1"',
      'line 5, enum 1: plane/ids is "1", expected "2"',
      'line 5, enum 1: Members is "5", expected "2"',
      'line 5, enum 1: Status is "retired", expected "active"',
      'line 6, enum 2: plane/ids is "1", expected "0"',
      'line 6, enum 2: Members is "2", expected "0"',
      'line 6, enum 2: Status is "active", expected "retired"',
    ]);
  });

  it("reports a derived cell whose source field is absent or of the wrong type", () => {
    const failures = checkFixture("enum-register", (root) => {
      editJson(root, "enum/1/enum.json", ({ name, ...rest }) => ({ ...rest, closed: "false" }));
      editJson(root, "enum/2/enum.json", (document) => ({ ...document, values: "On" }));
      editJson(root, "enum/2/mapping.json", (mapping) => ({ ...mapping, usage: {} }));
    });
    assert.deepEqual(codesOf(failures), Array(6).fill("enum_register_source_invalid"));
    assert.deepEqual(messagesOf(failures), [
      "line 5, enum 1: Name cannot be derived, enum/1/enum.json name is absent",
      'line 5, enum 1: Closed cannot be derived, enum/1/enum.json closed is "false"',
      'line 6, enum 2: Values cannot be derived, enum/2/enum.json values is "On"',
      "line 6, enum 2: plane/ids cannot be derived, enum/2/mapping.json usage is {}",
      "line 6, enum 2: Members cannot be derived, enum/2/mapping.json usage is {}",
      "line 6, enum 2: Status cannot be derived, enum/2/mapping.json usage is {}",
    ]);
  });
});
