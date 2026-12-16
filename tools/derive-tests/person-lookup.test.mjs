import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture } from "./support/fixture.mjs";

const PART = { member: "response:value[].displayName", url_path_from: 1, url_scheme: "https" };
const REASON = "The fixture's widget name may be stated exactly, or looked up in the widgets list and sent as part of a URL.";

// fabric/4's body:displayName stays a person input, with an optional lookup in the widgets list
// (fabric/1) of the same workspace, whose selected record gives the value through identity_part.
function withLookup(parts, { kind = "person", source = {}, lookup } = {}) {
  parts.rulings.members.push({
    id: "M-TEST-WIDGET-NAME-LOOKUP",
    operation: "fabric/4",
    member: "body:displayName",
    kind,
    lookup: lookup ?? {
      source: {
        operation: "fabric/1",
        identity: "displayName",
        context: [{ input: "path_parameters:workspaceId", from: "path_parameters:workspaceId" }],
        identity_part: PART,
        ...source,
      },
    },
    reason: REASON,
  });
}

const displayName = (corpus) => JSON.parse(readFileSync(corpus.derived("4"), "utf8")).members.find((m) => m.member === "body:displayName");
const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("carries a person ruling's lookup source, with its context and identity_part, into the record", (t) => {
  const corpus = fixture({ change: (parts) => withLookup(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const input = displayName(corpus);
  assert.equal(input.kind, "person");
  assert.equal(input.source, undefined);
  assert.deepEqual(Object.keys(input.lookup), ["source"]);
  assert.equal(input.lookup.source.operation, "fabric/1");
  assert.equal(input.lookup.source.records, "response:value[]");
  assert.equal(input.lookup.source.identity, "response:value[].displayName");
  assert.deepEqual(input.lookup.source.context, [{ input: "path_parameters:workspaceId", from: "path_parameters:workspaceId" }]);
  assert.deepEqual(input.lookup.source.identity_part, PART);
  assert.equal(input.basis, "ruling:M-TEST-WIDGET-NAME-LOOKUP");
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.person.some((line) => line.startsWith("A person input may carry lookup: { source }")));
  assert.ok(rules.hand_over.some((line) => line.startsWith("source.identity_part says that the value sent")));
});

test("refuses an identity_part with a missing member, a bad index or scheme, or beside composed", (t) => {
  for (const [source, code, detail] of [
    [{ identity_part: { ...PART, member: "response:value[].widgetKey" } }, "identity_part_member_missing", "response:value[].widgetKey"],
    [{ identity_part: { ...PART, url_path_from: 0 } }, "identity_part_index_invalid", 0],
    [{ identity_part: { ...PART, url_scheme: "HTTPS" } }, "identity_part_scheme_invalid", "HTTPS"],
    [{ composed: { parts: ["response:value[].workspaceId", "response:value[].id"], separator: "/" } }, "identity_part_with_composed", undefined],
  ]) {
    const corpus = fixture({ change: (parts) => withLookup(parts, { source }) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}`);
    const failure = failureOf(result, code);
    assert.ok(failure, `${code}: ${result.stdout}`);
    assert.equal(failure.op, "fabric/4");
    assert.equal(failure.member, "body:displayName");
    assert.deepEqual(failure.detail, detail);
  }
});

test("refuses a lookup source on a ruling that is not of kind person, or beside another key", (t) => {
  for (const options of [
    { kind: "gap" },
    { lookup: { source: { operation: "fabric/1", identity: "displayName" }, by: "body:size" } },
  ]) {
    const corpus = fixture({ change: (parts) => withLookup(parts, options) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.match(result.stdout + result.stderr, /person_lookup_ruling_invalid/);
  }
});

test("carries a from_match binding, and refuses one outside the records or match_on, or beside from", (t) => {
  const matched = { input: "path_parameters:workspaceId", from_match: "response:value[].displayName", when_absent: "resolve-independently" };
  const good = fixture({ change: (parts) => withLookup(parts, { source: { context: [matched] } }) });
  t.after(good.remove);
  const build = good.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(displayName(good).lookup.source.context, [matched]);
  for (const [binding, code] of [
    [{ ...matched, from_match: "response:value[].widgetKey" }, "context_from_match_missing"],
    [{ ...matched, from_match: "response:value[].size" }, "context_from_match_not_matched"],
    [{ ...matched, from: "path_parameters:workspaceId" }, "context_binding_invalid"],
  ]) {
    const corpus = fixture({ change: (parts) => withLookup(parts, { source: { context: [binding] } }) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}`);
    assert.ok(failureOf(result, code), `${code}: ${result.stdout}`);
  }
});

test("carries a plain-path identity_part and a context suffix, and refuses mixed forms or a suffix without from", (t) => {
  const plain = { member: "response:value[].displayName", path_from: 1 };
  const suffixed = { input: "path_parameters:workspaceId", from: "path_parameters:workspaceId", suffix: "/Files" };
  const good = fixture({ change: (parts) => withLookup(parts, { source: { identity_part: plain, context: [suffixed] } }) });
  t.after(good.remove);
  const build = good.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(displayName(good).lookup.source.identity_part, plain);
  assert.deepEqual(displayName(good).lookup.source.context, [suffixed]);
  const check = good.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  for (const [source, code] of [
    [{ identity_part: { ...plain, url_scheme: "https" } }, "identity_part_form_invalid"],
    [{ identity_part: { member: plain.member } }, "identity_part_form_invalid"],
    [{ identity_part: { ...plain, path_from: 0 } }, "identity_part_index_invalid"],
    [{ context: [{ input: "path_parameters:workspaceId", value: "x", suffix: "/Files" }] }, "context_suffix_invalid"],
  ]) {
    const corpus = fixture({ change: (parts) => withLookup(parts, { source }) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, `${code}: ${result.stdout}`);
    assert.ok(failureOf(result, code), `${code}: ${result.stdout}`);
  }
});

test("carries an any_of lookup, and refuses one with a single source or two of the same list", (t) => {
  const widgets = { operation: "fabric/1", identity: "displayName", context: [{ input: "path_parameters:workspaceId", from: "path_parameters:workspaceId" }] };
  const workspaces = { operation: "fabric/3", identity: "displayName" };
  const good = fixture({ change: (parts) => withLookup(parts, { lookup: { any_of: [widgets, workspaces] } }) });
  t.after(good.remove);
  const build = good.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const lookup = displayName(good).lookup;
  assert.deepEqual(Object.keys(lookup), ["any_of"]);
  assert.deepEqual(lookup.any_of.map((s) => s.operation), ["fabric/1", "fabric/3"]);
  const check = good.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const single = fixture({ change: (parts) => withLookup(parts, { lookup: { any_of: [widgets] } }) });
  t.after(single.remove);
  assert.equal(single.run("build").status, 2);
  const same = fixture({ change: (parts) => withLookup(parts, { lookup: { any_of: [widgets, { ...widgets }] } }) });
  t.after(same.remove);
  const refused = same.run("build");
  assert.equal(refused.status, 1, refused.stdout);
  assert.ok(failureOf(refused, "lookup_any_of_invalid"), refused.stdout);
});

test("carries a search-each from_match binding, and refuses search-each without from_match", (t) => {
  const searched = { input: "path_parameters:workspaceId", from_match: "response:value[].displayName", when_absent: "search-each" };
  const good = fixture({ change: (parts) => withLookup(parts, { source: { context: [searched] } }) });
  t.after(good.remove);
  const build = good.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(displayName(good).lookup.source.context, [searched]);
  const check = good.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
  const rules = JSON.parse(readFileSync(good.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.context.some((line) => line.includes("search-each, only on a from_match binding")));
  const plain = fixture({ change: (parts) => withLookup(parts, { source: { context: [{ input: "path_parameters:workspaceId", from: "path_parameters:workspaceId", when_absent: "search-each" }] } }) });
  t.after(plain.remove);
  const refused = plain.run("build");
  assert.equal(refused.status, 1, refused.stdout);
  assert.ok(failureOf(refused, "when_absent_search_each_invalid"), refused.stdout);
});

test("carries identity_part match_tail into the record and the rules, and refuses one that is not a boolean", (t) => {
  const tail = { member: "response:value[].displayName", path_from: 1, match_tail: true };
  const good = fixture({ change: (parts) => withLookup(parts, { source: { identity_part: tail } }) });
  t.after(good.remove);
  const build = good.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(displayName(good).lookup.source.identity_part, tail);
  const rules = JSON.parse(readFileSync(good.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.hand_over.some((line) => line.includes("With identity_part.match_tail true")));
  const bad = fixture({ change: (parts) => withLookup(parts, { source: { identity_part: { ...tail, match_tail: "yes" } } }) });
  t.after(bad.remove);
  const refused = bad.run("build");
  assert.equal(refused.status, 1, refused.stdout);
  assert.ok(failureOf(refused, "shape_value_invalid"), refused.stdout);
});

test("carries a search-each first_value, and refuses one without search-each or empty", (t) => {
  const first = { input: "path_parameters:workspaceId", from_match: "response:value[].displayName", when_absent: "search-each", first_value: "dbo" };
  const good = fixture({ change: (parts) => withLookup(parts, { source: { context: [first] } }) });
  t.after(good.remove);
  const build = good.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(displayName(good).lookup.source.context, [first]);
  const rules = JSON.parse(readFileSync(good.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.context.some((line) => line.includes("With first_value, the consumer reads the source with the input set to first_value first")));
  for (const binding of [{ ...first, when_absent: "resolve-independently" }, { ...first, first_value: "" }]) {
    const corpus = fixture({ change: (parts) => withLookup(parts, { source: { context: [binding] } }) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 1, result.stdout);
    assert.ok(failureOf(result, "search_each_first_invalid"), result.stdout);
  }
});
