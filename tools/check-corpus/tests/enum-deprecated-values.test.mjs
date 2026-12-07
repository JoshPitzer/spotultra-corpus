import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const definition = "enum/2/enum.json";

const retired = { value: "Legacy", reason: "Microsoft says this mode will be removed.", replacement: "On" };

const withDeprecated = (deprecated, change = {}) => (root) =>
  editJson(root, definition, (enumeration) => ({ ...enumeration, ...change, deprecated_values: deprecated }));

const check = (deprecated, change) => checkFixture("enum-deprecated-values", withDeprecated(deprecated, change));

describe("enum-deprecated-values check", () => {
  it("passes when no enum has deprecated_values", () => {
    assert.deepEqual(checkFixture("enum-deprecated-values"), []);
  });

  it("passes on valid entries, with and without a replacement", () => {
    assert.deepEqual(check([retired, { value: "Old", reason: "Microsoft says this mode is deprecated." }]), []);
  });

  it("passes on integer and boolean enums whose values have that type", () => {
    assert.deepEqual(check([{ value: 3, reason: "Deprecated.", replacement: 1 }], { type: "integer", values: [1, 2] }), []);
    assert.deepEqual(check([{ value: false, reason: "Deprecated." }], { type: "boolean", values: [true] }), []);
  });

  it("counts the reason in Unicode characters, not UTF-16 units", () => {
    assert.deepEqual(check([{ ...retired, reason: "\u{1F600}".repeat(200) }]), []);
    assert.deepEqual(check([{ ...retired, reason: "\u{1F600}".repeat(201) }]), [
      { code: "enum_deprecated_reason_long", file: definition, message: "deprecated_values[0].reason is 201 characters, more than 200" },
    ]);
  });

  it("reports deprecated_values that is not a non-empty list", () => {
    for (const deprecated of [[], {}, "Legacy", null]) {
      assert.deepEqual(check(deprecated), [
        { code: "enum_deprecated_values_malformed", file: definition, message: "deprecated_values is not a non-empty list" },
      ]);
    }
  });

  it("reports an entry that is not an object, has an unknown key or lacks value or reason", () => {
    const failures = check([
      "Legacy",
      { ...retired, since: "2024" },
      { reason: "Deprecated." },
      { value: "Old" },
      { value: "Older", reason: 7 },
    ]);
    assert.deepEqual(failures.map((failure) => failure.message), [
      "deprecated_values[0] is not an object",
      "deprecated_values[1] has the unknown key since",
      "deprecated_values[2] lacks the key value",
      "deprecated_values[3] lacks the key reason",
      "deprecated_values[4].reason is not text",
    ]);
    assert.ok(codesOf(failures).every((code) => code === "enum_deprecated_value_shape"));
  });

  it("reports a value not of the enum's type", () => {
    assert.deepEqual(check([{ ...retired, value: 4 }]), [
      { code: "enum_deprecated_value_type", file: definition, message: 'deprecated_values[0].value 4 is not of the enum\'s type "string"' },
    ]);
    assert.deepEqual(codesOf(check([{ value: 1.5, reason: "Deprecated." }], { type: "integer", values: [1] })), ["enum_deprecated_value_type"]);
  });

  it("reports a value that is also a current value", () => {
    assert.deepEqual(check([{ ...retired, value: "On" }]), [
      { code: "enum_deprecated_value_current", file: definition, message: 'deprecated_values[0].value "On" is also in values' },
    ]);
  });

  it("reports a value listed twice", () => {
    assert.deepEqual(check([retired, { value: "Legacy", reason: "Again." }]), [
      { code: "enum_deprecated_value_repeated", file: definition, message: 'deprecated_values[1].value "Legacy" repeats deprecated_values[0]' },
    ]);
  });

  it("reports a blank reason", () => {
    assert.deepEqual(check([{ ...retired, reason: " \t\n" }]), [
      { code: "enum_deprecated_reason_blank", file: definition, message: "deprecated_values[0].reason is blank" },
    ]);
    assert.deepEqual(codesOf(check([{ ...retired, reason: "" }])), ["enum_deprecated_reason_blank"]);
  });

  it("reports a reason longer than the limit", () => {
    assert.deepEqual(codesOf(check([{ ...retired, reason: "a".repeat(200) }])), []);
    assert.deepEqual(codesOf(check([{ ...retired, reason: "a".repeat(201) }])), ["enum_deprecated_reason_long"]);
  });

  it("reports a replacement that is not a current value", () => {
    assert.deepEqual(check([{ ...retired, replacement: "Off" }]), [
      { code: "enum_deprecated_replacement_unknown", file: definition, message: 'deprecated_values[0].replacement "Off" is not one of values' },
    ]);
    assert.deepEqual(codesOf(check([{ ...retired, replacement: "Legacy" }])), ["enum_deprecated_replacement_unknown"]);
  });

  it("reports every broken rule of one entry together", () => {
    assert.deepEqual(codesOf(check([{ value: "On", reason: "On" }, { value: "On", reason: "", replacement: "Gone" }])), [
      "enum_deprecated_value_current",
      "enum_deprecated_value_current",
      "enum_deprecated_value_repeated",
      "enum_deprecated_reason_blank",
      "enum_deprecated_replacement_unknown",
    ]);
  });
});
