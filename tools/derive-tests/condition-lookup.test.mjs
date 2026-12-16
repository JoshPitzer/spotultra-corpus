import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture } from "./support/fixture.mjs";

const REASON = "The fixture's widget name may be stated as text, or named as a widget of the workspace the same set names.";
const BINDING = { input: "path_parameters:workspaceId", from_condition: "response:value[].workspaceId" };

// The widgets list (fabric/1) compares displayName as a value; a condition_resources ruling lets the
// person name a widget of the workspace that the set's workspaceId condition resolves.
function withConditionLookup(parts, context = [BINDING], compare = "value") {
  parts.rulings.condition_resources.push({
    id: "CR-TEST-WIDGET-NAME-LOOKUP",
    operations: ["fabric/1"],
    member: "displayName",
    compare,
    lookup: { source: { operation: "fabric/1", identity: "displayName", context } },
    reason: REASON,
  });
}

const condition = (corpus) => JSON.parse(readFileSync(corpus.derived("1"), "utf8")).lists[0].conditions.find((c) => c.member === "response:value[].displayName");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("carries a value condition's lookup with a from_condition binding", (t) => {
  const corpus = fixture({ change: (parts) => withConditionLookup(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const c = condition(corpus);
  assert.equal(c.compare, "value");
  assert.equal(c.lookup.source.operation, "fabric/1");
  assert.deepEqual(c.lookup.source.context, [BINDING]);
  assert.equal(c.basis, "ruling:CR-TEST-WIDGET-NAME-LOOKUP");
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.sets.some((line) => line.startsWith("A condition whose compare is value may carry lookup")));
});

test("refuses a from_condition that names no identity condition, or one on an input's lookup", (t) => {
  const corpus = fixture({ change: (parts) => withConditionLookup(parts, [{ ...BINDING, from_condition: "response:value[].displayName" }]) });
  t.after(corpus.remove);
  const result = corpus.run("build");
  assert.equal(result.status, 1, result.stdout);
  assert.ok(failureOf(result, "context_from_condition_invalid"), result.stdout);
  const onInput = fixture({
    change: (parts) => parts.rulings.members.push({
      id: "M-TEST-WIDGET-NAME-INPUT", operation: "fabric/4", member: "body:displayName", kind: "person",
      lookup: { source: { operation: "fabric/1", identity: "displayName", context: [BINDING] } }, reason: REASON,
    }),
  });
  t.after(onInput.remove);
  const refused = onInput.run("build");
  assert.equal(refused.status, 1, refused.stdout);
  assert.ok(failureOf(refused, "context_from_condition_invalid"), refused.stdout);
});
