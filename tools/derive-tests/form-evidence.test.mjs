import assert from "node:assert/strict";
import { test } from "node:test";
import { completePersons } from "../derive-value-sources/forms.mjs";

test("form evidence preserves the cap and truncates long sentences with the suffix", () => {
  const input = { name: "start", leaf: "start", section: "query_parameters", member: "query_parameters:start", descriptor: { type: "string" } };
  for (const length of [319, 320, 321]) {
    const description = "Use the hh:mm format ".padEnd(length, "x");
    const spec = { operation: { parameters: [{ name: input.name, in: "query", description }] } };
    const record = { member: input.member, kind: "person" };
    completePersons(spec, [input], [record]);
    assert.deepEqual(record.form, {
      evidence: length <= 320 ? description : description.slice(0, 317) + "...",
      named: "time-of-day-hh:mm",
    });
  }
});
