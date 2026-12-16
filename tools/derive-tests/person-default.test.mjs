import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture } from "./support/fixture.mjs";

const REASON = "The fixture's widget name may be stated, or defaulted from the workspace the widget is created in.";
const RECORD = {
  source: { operation: "fabric/3", identity: "id", name: "displayName" },
  identity_from: "path_parameters:workspaceId",
};
const DEFAULT = {
  record: RECORD,
  parts: [{ literal: "Widget" }, { field: "response:value[].displayName", optional: true }],
  separator: " - ",
};

// fabric/4's body:displayName stays a person input, with a default built from the record of the
// workspaces list (fabric/3) whose id is the request's workspaceId.
function withDefault(parts, { kind = "person", ...changes } = {}) {
  parts.rulings.members.push({
    id: "M-TEST-WIDGET-NAME-DEFAULT",
    operation: "fabric/4",
    member: "body:displayName",
    kind,
    default: { ...DEFAULT, ...changes },
    reason: REASON,
  });
}

const displayName = (corpus) => JSON.parse(readFileSync(corpus.derived("4"), "utf8")).members.find((m) => m.member === "body:displayName");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("carries a person ruling's default, with its record source, identity_from and parts, into the record", (t) => {
  const corpus = fixture({ change: (parts) => withDefault(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const input = displayName(corpus);
  assert.equal(input.kind, "person");
  assert.deepEqual(Object.keys(input.default), ["record", "parts", "separator"]);
  assert.equal(input.default.record.source.operation, "fabric/3");
  assert.equal(input.default.record.source.records, "response:value[]");
  assert.equal(input.default.record.source.identity, "response:value[].id");
  assert.equal(input.default.record.identity_from, "path_parameters:workspaceId");
  assert.deepEqual(input.default.parts, DEFAULT.parts);
  assert.equal(input.default.separator, " - ");
  assert.equal(input.basis, "ruling:M-TEST-WIDGET-NAME-DEFAULT");
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.person.some((line) => line.startsWith("A person input may carry default: { when, record, parts, separator }")));
});

test("refuses a default whose identity_from, when, parts or separator do not fit", (t) => {
  for (const [changes, code] of [
    [{ record: { ...RECORD, identity_from: "body:size" } }, "person_default_identity_from_invalid"],
    [{ record: { ...RECORD, identity_from: "body:displayName" } }, "person_default_identity_from_invalid"],
    [{ record: { ...RECORD, source: { ...RECORD.source, match: [{ member: "response:value[].displayName" }] } } }, "person_default_record_invalid"],
    [{ when: { member: "body:size", resolved_by: "fabric/1" } }, "person_default_when_invalid"],
    [{ when: { member: "body:displayName", resolved_by: "fabric/3" } }, "person_default_when_invalid"],
    [{ parts: [{ field: "response:value[].displayName" }] }, "person_default_parts_too_few"],
    [{ parts: [{ literal: "Widget" }, "path_parameters:workspaceId"] }, "person_default_without_field"],
    [{ parts: [{ literal: "Widget" }, { field: "response:value[].widgetKey" }] }, "person_default_part_invalid"],
    [{ parts: [{ literal: "" }, { field: "response:value[].displayName" }] }, "person_default_part_invalid"],
    [{ parts: ["body:size", { field: "response:value[].displayName" }] }, "person_default_part_invalid"],
    [{ separator: "" }, "person_default_separator_invalid"],
  ]) {
    const corpus = fixture({ change: (parts) => withDefault(parts, changes) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}${result.stderr}`);
    const failure = failureOf(result, code);
    assert.ok(failure, `${code}: ${result.stdout}`);
    assert.equal(failure.op, "fabric/4");
    assert.equal(failure.member, "body:displayName");
  }
});

test("refuses a default on a ruling that is not of kind person, or without its record", (t) => {
  for (const options of [{ kind: "gap" }, { record: { identity_from: "path_parameters:workspaceId" } }, { parts: "Widget" }]) {
    const corpus = fixture({ change: (parts) => withDefault(parts, options) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.match(result.stdout + result.stderr, /person_default_ruling_invalid/);
  }
});
