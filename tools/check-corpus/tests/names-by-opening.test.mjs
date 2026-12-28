import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const contract = "power-bi/1/operation-contract/operation-contract.json";
const named = { opening: "<", filename: "report.rdl" };

const naming = (entries, root = { type: "binary" }) => (folder) =>
  editJson(folder, contract, (document) => ({ ...document, response: { variants: [{ status: 200, root, names_by_opening: entries }] } }));

const shape = (message) => ({ code: "names_by_opening_shape", file: contract, message });

describe("names-by-opening check", () => {
  it("passes without names, and with names for a binary answer", () => {
    assert.deepEqual(checkFixture("names-by-opening"), []);
    assert.deepEqual(checkFixture("names-by-opening", naming([named, { opening: "PK", filename: "report.zip" }])), []);
  });

  it("reports names on an answer that is not binary", () => {
    assert.deepEqual(checkFixture("names-by-opening", naming([named], { type: "object" })), [
      { code: "names_by_opening_root", file: contract, message: 'response.variants[0] names a file by its start, but its root type is "object", expected "binary"' },
    ]);
  });

  it("reports every departure from the shape", () => {
    assert.deepEqual(checkFixture("names-by-opening", naming([{ opening: " <", filename: "../report.rdl" }, { opening: "PK" }, { ...named, filename: "report..rdl" }, { ...named, media_type: "text/xml" }])), [
      shape("response.variants[0].names_by_opening[0].opening does not have the form opening"),
      shape("response.variants[0].names_by_opening[0].filename does not have the form filename"),
      shape("response.variants[0].names_by_opening[1] lacks the key filename"),
      shape("response.variants[0].names_by_opening[2].filename does not have the form filename"),
      shape("response.variants[0].names_by_opening[3] has the unknown key media_type"),
    ]);
    assert.deepEqual(checkFixture("names-by-opening", naming([])), [shape("response.variants[0].names_by_opening is empty")]);
    assert.deepEqual(checkFixture("names-by-opening", naming(named)), [shape("response.variants[0].names_by_opening is not a list")]);
  });

  it("reports a name that an earlier opening hides", () => {
    assert.deepEqual(checkFixture("names-by-opening", naming([named, { opening: "<?xml", filename: "report.xml" }])), [
      { code: "names_by_opening_hidden", file: contract, message: "response.variants[0].names_by_opening[1] is never reached, because names_by_opening[0] matches the same start" },
    ]);
  });
});
