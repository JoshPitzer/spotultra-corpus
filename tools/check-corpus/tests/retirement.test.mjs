import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { checkCorpus } from "../src/check-corpus.mjs";
import { createFixtureCorpus, removeFixtureCorpus, setMarker } from "./support/fixture-corpus.mjs";
import { marker, retire } from "./support/retire.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const withMarker = (retired) => checkFixture("retirement", (root) => retire(root, "fabric/2", retired));

const without = (key) => {
  const value = marker();
  delete value[key];
  return value;
};

const failing = [
  ["retired_malformed", "not an object", "2026-01-01"],
  ["retired_key_unknown", "an unknown key", marker({ replaced_on: "2026-01-01" })],
  ["retired_removed_on_missing", "no removed_on", without("removed_on")],
  ["retired_removed_on_invalid", "a removed_on that is no calendar date", marker({ removed_on: "2026-02-30" })],
  ["retired_evidence_missing", "no evidence", without("evidence")],
  ["retired_evidence_blank", "blank evidence", marker({ evidence: "  " })],
  ["retired_replacement_unstated", "neither replaced_by nor no_replacement", without("replaced_by")],
  ["retired_replacement_conflict", "both replaced_by and no_replacement", marker({ no_replacement: { reason: "None is published." } })],
  ["retired_replaced_by_malformed", "a replaced_by that is not an array", marker({ replaced_by: "fabric/1" })],
  ["retired_replaced_by_empty", "an empty replaced_by", marker({ replaced_by: [] })],
  ["retired_replacement_malformed", "a replacement that is not an object", marker({ replaced_by: ["fabric/1"] })],
  ["retired_replacement_key_unknown", "a replacement with an unknown key", marker({ replaced_by: [{ operation: "fabric/1", reason: "x" }] })],
  ["retired_replacement_operation_invalid", "a replacement with a malformed operation", marker({ replaced_by: [{ operation: "fabric/one" }] })],
  ["retired_replacement_unknown", "a replacement not in the index", marker({ replaced_by: [{ operation: "fabric/9" }] })],
  ["retired_replacement_self", "a replacement that is the operation itself", marker({ replaced_by: [{ operation: "fabric/2" }] })],
  ["retired_replacement_duplicate", "a replacement listed twice", marker({ replaced_by: [{ operation: "fabric/1" }, { operation: "fabric/1", when: "always" }] })],
  ["retired_replacement_when_blank", "a blank when", marker({ replaced_by: [{ operation: "fabric/1", when: "" }] })],
  ["retired_no_replacement_malformed", "a no_replacement that is not an object", { ...without("replaced_by"), no_replacement: "none" }],
  ["retired_no_replacement_key_unknown", "a no_replacement with an unknown key", { ...without("replaced_by"), no_replacement: { reason: "None is published.", since: "2026" } }],
  ["retired_no_replacement_reason_blank", "a no_replacement without a reason", { ...without("replaced_by"), no_replacement: {} }],
];

describe("retirement check", () => {
  it("passes when no operation is retired", () => {
    assert.deepEqual(checkFixture("retirement"), []);
  });

  it("passes a marker with replacements, a date and a condition", () => {
    assert.deepEqual(withMarker(marker({ removed_on: "2026-03-31", replaced_by: [{ operation: "fabric/1", when: "listing things" }, { operation: "power-bi/1" }] })), []);
  });

  it("passes a marker that states there is no replacement", () => {
    assert.deepEqual(withMarker({ ...without("replaced_by"), no_replacement: { reason: "Microsoft publishes no successor." } }), []);
  });

  it("lets every check pass on a corpus with a retired operation", (t) => {
    const root = createFixtureCorpus();
    t.after(() => removeFixtureCorpus(root));
    retire(root);
    assert.deepEqual(checkCorpus(root).detail, []);
  });

  for (const [code, description, retired] of failing) {
    it(`reports ${description} as ${code}`, () => {
      const failures = withMarker(retired);
      assert.deepEqual(codesOf(failures), [code]);
      assert.equal(failures[0].file, "index.json");
      assert.match(failures[0].message, /^fabric\/2 retired/);
    });
  }

  it("reports a replacement that is itself retired", () => {
    const failures = checkFixture("retirement", (root) => {
      retire(root, "fabric/2");
      setMarker(root, "fabric/1", "retired", marker({ replaced_by: [{ operation: "power-bi/1" }] }));
    });
    assert.deepEqual(failures, [{ code: "retired_replacement_retired", file: "index.json", message: "fabric/2 retired.replaced_by[0].operation fabric/1 is itself retired" }]);
  });
});
