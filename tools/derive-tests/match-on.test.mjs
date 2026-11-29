import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture } from "./support/fixture.mjs";

const PROSE = { id: "ST-TEST-PROSE", pattern: "[Dd]escription$", reason: "The fixture treats a description as prose a person writes, not a value a person states." };
const TIME = { id: "ST-TEST-TIME", pattern: "DateTime$", compare: "date", reason: "The fixture declares this timestamp as plain text, so it is compared as a date and never as a whole value." };
const NOTES = { id: "CR-TEST-NOTES", member: "notes", exclude: true, reason: "The fixture treats notes as free text a person writes, not a value a person states." };

const OWNER = { id: "CR-TEST-OWNER", member: "owner.id", exclude: true, reason: "The fixture's owner is a principal that no list in the fixture returns, so its id is not a set condition." };

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const text = (name) => ({ name, type: "string" });

const widgetMembers = [
  text("details.kind"),
  text("details.frame.border.style"),
  text("description"),
  text("lastSyncDateTime"),
  { name: "homepage", type: "string", format: "uri" },
  { name: "createdAt", type: "string", format: "date-time" },
  { name: "secret", type: "string", sensitivity: { kind: "credential", when: "always" } },
  text("notes"),
  { name: "order", type: "integer" },
  { name: "rank", type: "integer" },
  { name: "labels", type: "array", items: { type: "object", members: [text("caption")] } },
  uuid("owner.id"),
  text("owner.displayName"),
  text("owner.userDetails.userPrincipalName"),
];

const widgetRecord = (parts) => parts.contracts[1].response.variants[0].members[0].items.members;

function withWidgetMembers(parts) {
  widgetRecord(parts).push(...widgetMembers);
  parts.rulings.stated_text.push(PROSE, TIME);
  parts.rulings.condition_resources.push(NOTES, OWNER);
}

function derived(t, change) {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
  const read = (id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));
  return { source: read("2").members.find((member) => member.member === "path_parameters:widgetId").source, list: read("1").lists[0] };
}

test("a record can be named by its name first, then by every text a person can state at any depth, and by its stage order", (t) => {
  const { source, list } = derived(t, withWidgetMembers);
  assert.deepEqual(source.match_on, [
    "response:value[].displayName",
    "response:value[].details.kind",
    "response:value[].details.frame.border.style",
    "response:value[].order",
  ]);
  const stated = list.conditions.filter((condition) => condition.compare === "value").map((condition) => condition.member);
  for (const member of source.match_on.filter((entry) => entry !== "response:value[].order")) assert.ok(stated.includes(member), member);
});

test("members with allowed values, a declared format, a credential, ruled-out text, text compared as a date, other numbers and members inside arrays do not name a record", (t) => {
  const { source } = derived(t, withWidgetMembers);
  for (const left of ["size", "homepage", "createdAt", "secret", "description", "notes", "lastSyncDateTime", "rank", "labels[].caption", "id", "workspaceId"]) {
    assert.ok(!source.match_on.includes(`response:value[].${left}`), left);
  }
});

test("the name of a related object names a record only when the record has no name of its own", (t) => {
  const named = derived(t, withWidgetMembers);
  assert.ok(!named.source.match_on.some((member) => member.startsWith("response:value[].owner.")));
  const unnamed = derived(t, (parts) => {
    withWidgetMembers(parts);
    const record = widgetRecord(parts);
    record.splice(record.findIndex((member) => member.name === "displayName"), 1);
  });
  assert.equal(unnamed.source.name, null);
  assert.deepEqual(unnamed.source.match_on, [
    "response:value[].details.kind",
    "response:value[].details.frame.border.style",
    "response:value[].order",
    "response:value[].owner.displayName",
    "response:value[].owner.userDetails.userPrincipalName",
  ]);
});
