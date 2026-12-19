import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, fixture } from "./support/fixture.mjs";

const COMPOSED = { parts: ["response:value[].workspaceId", "response:value[].id"], separator: "/" };
const REASON = "The fixture addresses a widget by its workspace and its own id, joined by a slash.";

// fabric/2's widgetId is taken from the widgets list (fabric/1) by a collection ruling that sends
// the selected record's workspaceId and id joined by "/".
function withComposed(parts, composed = COMPOSED) {
  parts.rulings.collections.push({
    id: "C-TEST-WIDGET-COMPOSED",
    collection: `${HOST}|/v1/workspaces/{}/widgets`,
    parameter: "widgetId",
    kind: "identity",
    source: { operation: "fabric/1", identity: "id", composed },
    reason: REASON,
  });
}

const widgetId = (corpus) => JSON.parse(readFileSync(corpus.derived("2"), "utf8")).members.find((m) => m.member === "path_parameters:widgetId");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("carries a ruling's composed parts and separator into the identity source", (t) => {
  const corpus = fixture({ change: (parts) => withComposed(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const input = widgetId(corpus);
  assert.equal(input.kind, "identity");
  assert.equal(input.source.operation, "fabric/1");
  assert.equal(input.source.identity, "response:value[].id");
  assert.deepEqual(input.source.composed, COMPOSED);
  assert.equal(input.basis, "ruling:C-TEST-WIDGET-COMPOSED");
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.hand_over.some((line) => line.startsWith("source.composed says that the value sent")));
});

test("refuses a composed source whose part is not a member of its records, or that has fewer than two parts", (t) => {
  for (const [composed, code, detail] of [
    [{ ...COMPOSED, parts: ["response:value[].workspaceId", "response:value[].widgetKey"] }, "composed_part_missing", "response:value[].widgetKey"],
    [{ ...COMPOSED, parts: ["response:value[].id"] }, "composed_parts_too_few", 1],
    [{ ...COMPOSED, separator: "" }, "composed_separator_invalid", ""],
  ]) {
    const corpus = fixture({ change: (parts) => withComposed(parts, composed) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}`);
    assert.deepEqual(failureOf(result, code), { op: "fabric/2", member: "path_parameters:widgetId", code, detail }, `${code}: ${result.stdout}`);
  }
});
