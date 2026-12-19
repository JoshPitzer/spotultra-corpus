import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture } from "./support/fixture.mjs";

const SOURCE = { parts: ["path_parameters:workspaceId", "body:displayName"], separator: "/" };
const REASON = "The fixture's widget size is, for this test only, the request's workspace and display name joined by a slash.";

// fabric/4's body:size is taken from two other required inputs of the same request.
function withFromInputs(parts, source = SOURCE) {
  parts.rulings.members.push({ id: "M-TEST-WIDGET-SIZE-FROM-INPUTS", operation: "fabric/4", member: "body:size", kind: "from_inputs", source, reason: REASON });
}

const size = (corpus) => JSON.parse(readFileSync(corpus.derived("4"), "utf8")).members.find((m) => m.member === "body:size");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("carries a from_inputs ruling's parts and separator into the record", (t) => {
  const corpus = fixture({ change: (parts) => withFromInputs(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const input = size(corpus);
  assert.equal(input.kind, "from_inputs");
  assert.deepEqual(input.source, SOURCE);
  assert.equal(input.basis, "ruling:M-TEST-WIDGET-SIZE-FROM-INPUTS");
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.kinds.from_inputs.startsWith("The value is the values of source.parts"));
});

test("refuses too few parts, a part that is optional, missing or the record itself, or an empty separator", (t) => {
  for (const [source, code, detail] of [
    [{ ...SOURCE, parts: ["path_parameters:workspaceId"] }, "from_inputs_parts_too_few", 1],
    [{ ...SOURCE, parts: ["path_parameters:workspaceId", "body:enabled"] }, "from_inputs_part_invalid", "body:enabled"],
    [{ ...SOURCE, parts: ["path_parameters:workspaceId", "body:colour"] }, "from_inputs_part_invalid", "body:colour"],
    [{ ...SOURCE, parts: ["path_parameters:workspaceId", "body:size"] }, "from_inputs_part_invalid", "body:size"],
    [{ ...SOURCE, separator: "" }, "from_inputs_separator_invalid", ""],
  ]) {
    const corpus = fixture({ change: (parts) => withFromInputs(parts, source) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}`);
    assert.deepEqual(failureOf(result, code), { op: "fabric/4", member: "body:size", code, detail }, `${code}: ${result.stdout}`);
  }
});
