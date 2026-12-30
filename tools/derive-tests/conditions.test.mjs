import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { codes, fixture, undocumented } from "./support/fixture.mjs";

const PROSE = { id: "ST-TEST-PROSE", pattern: "[Dd]escription$", reason: "The fixture treats a description as prose a person writes, not a value a person states." };
const NOTES = { id: "CR-TEST-NOTES", member: "notes", exclude: true, reason: "The fixture treats notes as free text a person writes, not a value a person states." };

const widgetMembers = [
  { name: "details.kind", type: "string" },
  { name: "details.label", type: "string" },
  { name: "description", type: "string" },
  { name: "details.description", type: "string" },
  { name: "homepage", type: "string", format: "uri" },
  { name: "createdAt", type: "string", format: "date-time" },
  { name: "secret", type: "string", sensitivity: { kind: "credential", when: "always" } },
  { name: "odata.tag", type: "string", name_semantics: "literal" },
  { name: "notes", type: "string" },
  { name: "rank", type: "integer" },
];

function withWidgetText(parts, rows) {
  parts.contracts[1].response.variants[0].members[0].items.members.push(...widgetMembers);
  parts.rulings.stated_text.push(...rows.stated_text);
  parts.rulings.condition_resources.push(...rows.condition_resources);
}

const valueConditions = (document) =>
  document.lists[0].conditions.filter((condition) => condition.compare === "value").map((condition) => condition.member);

test("admits stated text as a value condition and leaves out guarded text", (t) => {
  const corpus = fixture({ change: (parts) => withWidgetText(parts, { stated_text: [PROSE], condition_resources: [NOTES] }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stderr);
  const document = JSON.parse(readFileSync(corpus.derived("1"), "utf8"));
  assert.deepEqual(valueConditions(document), [
    "response:value[].displayName",
    "response:value[].details.kind",
    "response:value[].details.label",
  ]);
  for (const condition of document.lists[0].conditions.filter((c) => c.compare === "value")) {
    assert.deepEqual(Object.keys(condition), ["member", "compare", "applied"]);
    assert.equal(condition.applied, "after-reading");
  }
  assert.deepEqual(document.lists[0].show, ["response:value[].displayName"]);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
});

test("offers dates and numbers as ordered conditions that are never filters", (t) => {
  const asDate = { id: "ST-TEST-TIME", pattern: "TimeUtc$", compare: "date", reason: "The fixture holds a timestamp as plain text, which is compared as a date." };
  const code = { id: "CR-TEST-CODE", member: "rank", exclude: true, reason: "The fixture treats rank as a code, not an amount to compare." };
  const corpus = fixture({
    change: (parts) => {
      withWidgetText(parts, { stated_text: [PROSE, asDate], condition_resources: [NOTES, code] });
      const list = parts.contracts[1];
      list.response.variants[0].members[0].items.members.push(
        { name: "usage.lastUsedDate", type: "string", format: "date" },
        { name: "startTimeUtc", type: "string" },
        { name: "count", type: "integer" },
        { name: "usage.ratio", type: "number" },
        { name: "runs", type: "array", items: { type: "object", members: [{ name: "endedAt", type: "string", format: "date-time" }, { name: "rows", type: "integer" }] } },
      );
      list.query_parameters = { members: [{ name: "count", type: "integer", required: false }, { name: "createdAt", type: "string", required: false }] };
      parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push(
        { in: "query", name: "count", required: false, type: "integer" },
        { in: "query", name: "createdAt", required: false, type: "string" },
      );
    },
  });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stderr);
  const document = JSON.parse(readFileSync(corpus.derived("1"), "utf8"));
  const ordered = document.lists[0].conditions.filter((condition) => ["date", "number"].includes(condition.compare));
  assert.deepEqual(ordered.map((condition) => [condition.member, condition.compare]), [
    ["response:value[].createdAt", "date"],
    ["response:value[].usage.lastUsedDate", "date"],
    ["response:value[].startTimeUtc", "date"],
    ["response:value[].count", "number"],
    ["response:value[].usage.ratio", "number"],
    ["response:value[].runs[].endedAt", "date"],
    ["response:value[].runs[].rows", "number"],
  ]);
  for (const condition of ordered) {
    assert.equal(condition.applied, "after-reading");
    assert.equal(condition.filter, undefined);
  }
  assert.equal(ordered.find((condition) => condition.member.endsWith("startTimeUtc")).basis, "ruling:ST-TEST-TIME");
  assert.ok(!document.lists[0].show.some((member) => ordered.some((condition) => condition.member === member)));
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
});

test("refuses a stated_text row whose compare is not a date", (t) => {
  const corpus = fixture({
    change: (parts) => parts.rulings.stated_text.push({ id: "ST-TEST-KIND", pattern: "TimeUtc$", compare: "number", reason: "The fixture gives a stated_text row a comparison that text cannot take." }),
  });
  t.after(corpus.remove);
  const result = corpus.run("check");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /stated_text_compare_invalid/);
});

test("fails the check when a stated_text row excludes nothing", (t) => {
  const unused = { id: "ST-TEST-UNUSED", pattern: "Nowhere$", reason: "The fixture names a pattern that no record member carries." };
  const corpus = fixture({ change: (parts) => withWidgetText(parts, { stated_text: [PROSE, unused], condition_resources: [NOTES] }) });
  t.after(corpus.remove);
  const check = corpus.run("check");
  assert.equal(check.status, 1);
  assert.ok(codes(check).includes("ruling_unused"), check.stdout);
});

test("never attaches a list filter to a text condition, so a filter ruling that names one is unused", (t) => {
  const filter = { id: "LC-TEST-NAME", member: "displayName", query_inputs: ["name"], filter: "query_parameters:name", reason: "The fixture gives a text member a request filter, which a text condition never takes." };
  const corpus = fixture({
    change: (parts) => {
      parts.contracts[1].query_parameters = { members: [{ name: "name", type: "string", required: false }] };
      parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: "name", required: false, type: "string" });
      parts.rulings.list_conditions.push(filter);
    },
  });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  assert.deepEqual(codes(build), ["ruling_unused"], build.stdout);
  assert.equal(build.json.written, 0);
});

test("refuses a stated_text row without a pattern", (t) => {
  const corpus = fixture({
    change: (parts) => parts.rulings.stated_text.push({ id: "ST-TEST-EMPTY", reason: "The fixture gives a stated_text row with no pattern at all." }),
  });
  t.after(corpus.remove);
  const result = corpus.run("check");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /stated_text_pattern_missing: "ST-TEST-EMPTY"/);
});

test("offers no condition on a member the list returns only when an optional query input asks for it", (t) => {
  const corpus = fixture({
    change: (parts) => {
      const list = parts.contracts[1];
      list.response.variants[0].members[0].items.members.push({ name: "details.kind", type: "string" }, { name: "small", type: "string" }, { name: "owner.name", type: "string" });
      list.query_parameters = { members: [{ name: "$expand", type: "string", required: false }, { name: "include", type: "string", required: false, enum_ref: 1 }] };
      parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push(
        { in: "query", name: "$expand", required: false, type: "string", description: "Expands related data inline. Supports `details`." },
        { in: "query", name: "include", required: false, type: "string" },
      );
      parts.rulings.omissions.push(undocumented("OM-TEST-EXPAND", "fabric/1", "query_parameters:$expand", { description: "Expands related data inline. Supports `details`." }));
    },
  });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stderr);
  const document = JSON.parse(readFileSync(corpus.derived("1"), "utf8"));
  const members = document.lists[0].conditions.map((condition) => condition.member);
  assert.ok(members.includes("response:value[].owner.name"));
  assert.ok(!members.includes("response:value[].details.kind"));
  assert.ok(!members.includes("response:value[].small"));
});

function withSizeFilter(parts, values) {
  parts.contracts[1].query_parameters = { members: [{ name: "size", type: "string", required: false }] };
  parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: "size", required: false, type: "string" });
  if (values !== undefined) parts.rulings.members.push({ id: "M-TEST-SIZE", operation: "fabric/1", member: "query_parameters:size", kind: "fixed_values", source: { values }, reason: "The fixture states the sizes the filter takes." });
}

for (const [title, values, expected] of [
  ["takes the values of the record", undefined, { applied: "filter", filter: { input: "query_parameters:size" } }],
  ["is ruled to take every value", ["Large", "Medium", "Small"], { applied: "filter", filter: { input: "query_parameters:size" } }],
  ["lacks a value the condition offers", ["Small"], { applied: "after-reading", filter: undefined }],
]) test(`a condition whose filter ${title} is applied as ${expected.applied}`, (t) => {
  const corpus = fixture({ change: (parts) => withSizeFilter(parts, values) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const document = JSON.parse(readFileSync(corpus.derived("1"), "utf8"));
  const { applied, filter, enum_ref: offered } = document.lists[0].conditions.find((condition) => condition.member === "response:value[].size");
  assert.deepEqual({ applied, filter }, expected);
  assert.equal(offered, 1);
  assert.equal(corpus.run("check").status, 0);
});
