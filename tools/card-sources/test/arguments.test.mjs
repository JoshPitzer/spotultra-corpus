import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { parseArguments } from "../src/arguments.mjs";
import { selectOperations } from "../src/corpus/select.mjs";

const defaults = { corpus: "corpus" };
const operations = [{ plane: "fabric", id: "1" }, { plane: "power-bi", id: "2" }];

describe("arguments", () => {
  it("reads a command, its options and resolves paths", () => {
    const options = parseArguments(["attribute", "--operations", "fabric/1", "--docs", "d", "--detail"], defaults);
    assert.equal(options.command, "attribute");
    assert.equal(options.operations, "fabric/1");
    assert.equal(options.docs, path.resolve("d"));
    assert.equal(options.detail, true);
  });

  it("rejects an unknown command or option", () => {
    assert.throws(() => parseArguments(["build"], defaults), /Usage/);
    assert.throws(() => parseArguments(["check", "--force"], defaults), /Unknown or incomplete option/);
  });
});

describe("operation selection", () => {
  it("selects all, or the operations listed", () => {
    assert.equal(selectOperations(operations, "all").length, 2);
    assert.deepEqual(selectOperations(operations, "power-bi/2"), [operations[1]]);
  });

  it("requires a selection and rejects unknown operations", () => {
    assert.throws(() => selectOperations(operations, null), /--operations is required/);
    assert.throws(() => selectOperations(operations, "fabric/9"), /Unknown operation/);
  });
});
