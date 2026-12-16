import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { codes, fixture } from "./support/fixture.mjs";

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const text = (name) => ({ name, type: "string" });

const deepMembers = [
  { name: "settings.display.mode", type: "string", enum_ref: 1 },
  { name: "settings.display.pinned", type: "boolean" },
  text("settings.display.frame.border.style"),
  text("owner.userDetails.userPrincipalName"),
  { name: "settings.display.audit.checkedAt", type: "string", format: "date-time" },
  { name: "settings.display.audit.passes", type: "integer" },
  uuid("ref.target.widgetId"),
  uuid("ref.target.workspaceId"),
  uuid("link.widgetId"),
];

const withDeepMembers = (parts, extra = []) => parts.contracts[1].response.variants[0].members[0].items.members.push(...deepMembers, ...extra);

const listOf = (corpus) => JSON.parse(readFileSync(corpus.derived("1"), "utf8")).lists[0];

test("admits members any number of objects deep under the same type rules, applied after reading and never shown", (t) => {
  const corpus = fixture({ change: (parts) => withDeepMembers(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const list = listOf(corpus);
  const deep = list.conditions.filter((condition) => condition.member.slice(list.records.length + 1).split(".").length > 2);
  assert.deepEqual(deep.map((condition) => [condition.member, condition.compare]), [
    ["response:value[].settings.display.mode", "fixed_values"],
    ["response:value[].settings.display.pinned", "fixed_values"],
    ["response:value[].settings.display.frame.border.style", "value"],
    ["response:value[].owner.userDetails.userPrincipalName", "value"],
    ["response:value[].settings.display.audit.checkedAt", "date"],
    ["response:value[].settings.display.audit.passes", "number"],
    ["response:value[].ref.target.widgetId", "identity"],
    ["response:value[].ref.target.workspaceId", "identity"],
  ]);
  for (const condition of deep) {
    assert.equal(condition.applied, "after-reading");
    assert.equal(condition.filter, undefined);
  }
  assert.deepEqual(list.show, ["response:value[].displayName"]);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.sets.some((line) => /any number of objects deep/u.test(line) && /does not hold the member/u.test(line)));
});

test("resolves a nested identity in the scope its enclosing object names, and leaves one with no such sibling in the list's own scope", (t) => {
  const corpus = fixture({ change: (parts) => withDeepMembers(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const resource = (member) => listOf(corpus).conditions.find((condition) => condition.member === member).resource;
  assert.equal(resource("response:value[].ref.target.widgetId").operation, "fabric/1");
  assert.deepEqual(resource("response:value[].ref.target.widgetId").context, [{ input: "path_parameters:workspaceId", from_member: "response:value[].ref.target.workspaceId" }]);
  assert.equal(resource("response:value[].link.widgetId").operation, "fabric/1");
  assert.deepEqual(resource("response:value[].link.widgetId").context, [{ input: "path_parameters:workspaceId", from: "path_parameters:workspaceId" }]);
  assert.equal(resource("response:value[].ref.target.workspaceId").operation, "fabric/3");
});

test("refuses a deep identity that no ruling or rule resolves, and builds once a ruling settles it", (t) => {
  const unresolved = fixture({ change: (parts) => withDeepMembers(parts, [uuid("origin.batch.jobId")]) });
  t.after(unresolved.remove);
  const refused = unresolved.run("build");
  assert.equal(refused.status, 1);
  assert.ok(codes(refused).includes("condition_resource_missing"), refused.stdout);
  const ruled = fixture({
    change: (parts) => {
      withDeepMembers(parts, [uuid("origin.batch.jobId")]);
      parts.rulings.condition_resources.push({ id: "CR-TEST-BATCH-JOB", member: "origin.batch.jobId", exclude: true, reason: "The fixture's batch job id names a run that no list returns, so it is not a set condition." });
    },
  });
  t.after(ruled.remove);
  const build = ruled.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.ok(!listOf(ruled).conditions.some((condition) => condition.member.endsWith("jobId")));
});
