import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, codes, fixture } from "./support/fixture.mjs";

const object = (name, members) => ({ name, type: "array", items: { type: "object", members } });
const text = (name) => ({ name, type: "string" });

const arrayMembers = [
  object("tags", [{ name: "id", type: "string", format: "uuid" }, text("displayName")]),
  object("subscriptions", [text("title"), object("users", [text("identifier")])]),
  { name: "owners", type: "array", items: { type: "string" } },
  object("viewers", [text("identifier")]),
  object("parts", [text("name")]),
  object("grades", [{ name: "size", type: "string", enum_ref: 1 }, { name: "current", type: "boolean" }, { name: "since", type: "string", format: "date-time" }]),
];

const TAG = {
  id: "R-TEST-TAG-ELEMENT", name_pattern: "^tags\\[\\]\\.id$", host: HOST, scope: "non-admin",
  collection_list: `${HOST}|/v1/tags`, source: { identity: "id" },
  reason: "The fixture's tag element id identifies a tag that the tags list owns.",
};

function withArrays(parts, { ruling = true, unnamed = false } = {}) {
  const record = parts.contracts[1].response.variants[0].members[0].items;
  record.members.push(...arrayMembers);
  if (unnamed) record.members = record.members.filter((member) => member.name !== "displayName");
  parts.contracts[5] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "5", operation: "List Tags", host: HOST, method: "GET", path: "/v1/tags",
    response: { variants: [{ status: 200, members: [object("value", [{ name: "id", type: "string", format: "uuid" }, text("displayName")])] }] },
  };
  parts.spec.paths["/v1/tags"] = { get: { "x-spotultra-spotultra-id": "5", "x-spotultra-plane": "Fabric", parameters: [] } };
  parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.responses = { 200: { description: "OK", schema: { $ref: "#/definitions/Widgets" } } };
  parts.spec.definitions.Widgets = { type: "object", properties: { value: { type: "array", items: { $ref: "#/definitions/Widget" } } } };
  parts.spec.definitions.Widget = {
    type: "object",
    properties: {
      viewers: { type: "array", description: "(Empty value) The widget viewers. This property will be removed from the payload response in an upcoming release.", items: { type: "object" } },
      parts: { type: "array", description: "The widget parts. Only returned when `$expand` is set to `parts` in the request.", items: { type: "object" } },
    },
  };
  if (ruling) parts.rulings.resources.push(TAG);
}

const conditionsOf = (corpus) => JSON.parse(readFileSync(corpus.derived("1"), "utf8")).lists[0];

test("admits members inside arrays at any depth and the elements of arrays of single values under the same rules, and leaves out arrays the list does not return", (t) => {
  const corpus = fixture({ change: (parts) => withArrays(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const list = conditionsOf(corpus);
  const inside = list.conditions.filter((condition) => condition.member.slice(list.records.length).includes("[]"));
  assert.deepEqual(inside.map((condition) => [condition.member, condition.compare]), [
    ["response:value[].tags[].id", "identity"],
    ["response:value[].tags[].displayName", "value"],
    ["response:value[].subscriptions[].title", "value"],
    ["response:value[].subscriptions[].users[].identifier", "value"],
    ["response:value[].owners[]", "value"],
    ["response:value[].grades[].size", "fixed_values"],
    ["response:value[].grades[].current", "fixed_values"],
    ["response:value[].grades[].since", "date"],
  ]);
  const tag = inside[0];
  assert.equal(tag.resource.operation, "fabric/5");
  assert.equal(tag.resource.basis, "ruling:R-TEST-TAG-ELEMENT");
  for (const condition of inside) {
    assert.equal(condition.applied, "after-reading");
    assert.equal(condition.filter, undefined);
  }
  assert.ok(list.show.every((member) => !member.slice(list.records.length).includes("[]")));
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.sets.some((line) => /array of single values/u.test(line) && /must all be met by one element of it, level by level/u.test(line) && /empty or absent array meets no/u.test(line)));
});

test("keeps array members out of show on a list whose records have no name", (t) => {
  const corpus = fixture({ change: (parts) => withArrays(parts, { unnamed: true }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const list = conditionsOf(corpus);
  assert.ok(list.conditions.some((condition) => condition.member === "response:value[].grades[].size"));
  assert.ok(list.show.length > 0);
  assert.ok(list.show.every((member) => !member.slice(list.records.length).includes("[]")), JSON.stringify(list.show));
});

test("shows a record without a name by its id, its members with allowed values and its text members, never by an id and a type alone", (t) => {
  const corpus = fixture({ change: (parts) => { withArrays(parts, { unnamed: true }); parts.contracts[1].response.variants[0].members[0].items.members.push(text("ownerEmail")); } });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const list = conditionsOf(corpus);
  assert.deepEqual(list.show, ["response:value[].id", "response:value[].size", "response:value[].ownerEmail"]);
  assert.ok(list.conditions.some((condition) => condition.member === "response:value[].tags[].displayName" && condition.compare === "value"));
});

test("refuses an identity inside an array that no ruling or rule resolves", (t) => {
  const corpus = fixture({ change: (parts) => withArrays(parts, { ruling: false }) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  assert.ok(codes(build).includes("condition_resource_missing"), build.stdout);
});
