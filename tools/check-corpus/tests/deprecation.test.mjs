import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkCorpus } from "../src/check-corpus.mjs";
import { createFixtureCorpus, editJson, removeFixtureCorpus } from "./support/fixture-corpus.mjs";
import { retire } from "./support/retire.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const deprecation = (changes = {}) => ({
  retires_on: "2027-03-31",
  evidence: "Microsoft's reference page, read on 2026-12-06, says this beta call will be deprecated on March 31, 2027.",
  replaced_by: [{ operation: "fabric/1" }],
  ...changes,
});

const without = (key) => {
  const value = deprecation();
  delete value[key];
  return value;
};

function deprecate(root, key, marker) {
  const [plane, id] = key.split("/");
  editJson(root, "index.json", (index) => {
    index.ids[plane][id].deprecated = marker;
    return index;
  });
}

const withMarker = (marker) => checkFixture("deprecation", (root) => deprecate(root, "fabric/2", marker));

const failing = [
  ["deprecated_malformed", "not an object", "2027-03-31"],
  ["deprecated_key_unknown", "an unknown key", deprecation({ removed_on: null })],
  ["deprecated_retires_on_missing", "no retires_on", without("retires_on")],
  ["deprecated_retires_on_invalid", "a retires_on that is no calendar date", deprecation({ retires_on: "2027-02-30" })],
  ["deprecated_retires_on_invalid", "a retires_on written as prose", deprecation({ retires_on: "March 31, 2027" })],
  ["deprecated_evidence_missing", "no evidence", without("evidence")],
  ["deprecated_evidence_blank", "blank evidence", deprecation({ evidence: " " })],
  ["deprecated_replacement_unstated", "neither replaced_by nor no_replacement", without("replaced_by")],
  ["deprecated_replacement_conflict", "both replaced_by and no_replacement", deprecation({ no_replacement: { reason: "None." } })],
  ["deprecated_replaced_by_empty", "an empty replaced_by", deprecation({ replaced_by: [] })],
  ["deprecated_replacement_malformed", "a replacement that is a bare string", deprecation({ replaced_by: ["fabric/1"] })],
  ["deprecated_replacement_key_unknown", "a replacement with an unknown key", deprecation({ replaced_by: [{ operation: "fabric/1", since: "2027" }] })],
  ["deprecated_replacement_operation_invalid", "a malformed operation", deprecation({ replaced_by: [{ operation: "fabric/one" }] })],
  ["deprecated_replacement_unknown", "a replacement not in the index", deprecation({ replaced_by: [{ operation: "fabric/9" }] })],
  ["deprecated_replacement_self", "a replacement that is the operation itself", deprecation({ replaced_by: [{ operation: "fabric/2" }] })],
  ["deprecated_replacement_duplicate", "a replacement listed twice", deprecation({ replaced_by: [{ operation: "fabric/1" }, { operation: "fabric/1", when: "always" }] })],
  ["deprecated_replacement_when_blank", "a blank when", deprecation({ replaced_by: [{ operation: "fabric/1", when: "" }] })],
  ["deprecated_no_replacement_reason_blank", "a no_replacement without a reason", { ...without("replaced_by"), no_replacement: {} }],
];

describe("deprecation check", () => {
  it("passes when no operation is deprecated", () => {
    assert.deepEqual(checkFixture("deprecation"), []);
  });

  it("passes a dated marker with replacements and a condition, and an undated one without a replacement", () => {
    assert.deepEqual(withMarker(deprecation({ replaced_by: [{ operation: "fabric/1", when: "for SQL sources" }, { operation: "power-bi/1" }] })), []);
    assert.deepEqual(withMarker({ ...without("replaced_by"), retires_on: null, no_replacement: { reason: "Microsoft names no successor." } }), []);
  });

  it("lets every check pass on a corpus with a deprecated operation", (t) => {
    const root = createFixtureCorpus();
    t.after(() => removeFixtureCorpus(root));
    deprecate(root, "fabric/2", deprecation());
    assert.deepEqual(checkCorpus(root).detail, []);
  });

  for (const [code, description, marker] of failing) {
    it(`reports ${description} as ${code}`, () => {
      const failures = withMarker(marker);
      assert.deepEqual(codesOf(failures), [code]);
      assert.equal(failures[0].file, "index.json");
      assert.match(failures[0].message, /^fabric\/2 deprecated/);
    });
  }

  it("reports a replacement that is retired", () => {
    const failures = checkFixture("deprecation", (root) => {
      retire(root, "fabric/1", { removed_on: null, evidence: "Gone.", replaced_by: [{ operation: "power-bi/1" }] });
      deprecate(root, "fabric/2", deprecation());
    });
    assert.deepEqual(failures, [{ code: "deprecated_replacement_retired", file: "index.json", message: "fabric/2 deprecated.replaced_by[0].operation fabric/1 is retired" }]);
  });

  it("reports a replacement that is itself deprecated", () => {
    const failures = checkFixture("deprecation", (root) => {
      deprecate(root, "fabric/1", deprecation({ replaced_by: [{ operation: "power-bi/1" }] }));
      deprecate(root, "fabric/2", deprecation());
    });
    assert.deepEqual(failures, [{ code: "deprecated_replacement_deprecated", file: "index.json", message: "fabric/2 deprecated.replaced_by[0].operation fabric/1 is itself deprecated" }]);
  });

  it("reports an operation that is both retired and deprecated", () => {
    const failures = checkFixture("deprecation", (root) => {
      retire(root, "fabric/2");
      deprecate(root, "fabric/2", deprecation());
    });
    assert.deepEqual(failures, [{ code: "deprecated_retired", file: "index.json", message: "fabric/2 deprecated is not allowed beside retired" }]);
  });
});
