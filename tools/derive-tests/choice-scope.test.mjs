import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { codes, HOST, fixture, snapshot } from "./support/fixture.mjs";

const text = (name, extra = {}) => ({ name, type: "string", required: false, ...extra });
const chosen = (name, enumRef, required = false) => ({ name, type: "string", enum_ref: enumRef, required });
const derived = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));
const branch = (value, members, required = members) => ({ value, members, required });

const ENUMS = {
  2: ["Cloud", "Gateway", "Personal", "Automatic"],
  3: ["Anonymous", "Basic", "Key", "OAuth2"],
  4: ["Daily", "Monthly"],
  5: ["DayOfMonth", "OrdinalWeekday"],
  6: ["Dynamic", "Static"],
  7: ["AnyOf", "NoneOf"],
};

function schemaOf(members) {
  const root = { type: "object", properties: {} };
  for (const member of members) {
    const names = member.name.split(".");
    let node = root;
    for (const name of names.slice(0, -1)) node = node.properties[name] ??= { type: "object", properties: {} };
    const items = member.items?.members ? schemaOf(member.items.members) : member.items;
    node.properties[names.at(-1)] = { type: member.type, ...(items ? { items } : {}) };
  }
  return root;
}

function add(parts, id, name, collection, body) {
  parts.contracts[id] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: id, operation: name, host: HOST, method: "POST", path: `/v1/workspaces/{workspaceId}/${collection}`,
    path_parameters: { members: [{ name: "workspaceId", type: "string", format: "uuid", required: true }] },
    body: { required: true, root: { type: "object" }, ...body },
    response: { variants: [{ status: 201, members: [] }] },
  };
  parts.spec.paths[`/v1/workspaces/{workspaceId}/${collection}`] = { post: { "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric", parameters: [{ in: "body", name: "body", required: true, schema: schemaOf(body.members) }] } };
}

const credentialScope = { path: "linkType", values: ["Personal", "Cloud"] };
function withCredentials(parts, { scope = credentialScope, scopedFirst = false } = {}) {
  const enclosing = { path: "linkType", ownership: "person_owned", branches: [
    branch("Personal", ["credentials.credentialType"], []),
    branch("Cloud", ["credentials.credentialType"]),
    branch("Gateway", ["credentials.credentialType", "credentials.values"]),
  ] };
  const scoped = { path: "credentials.credentialType", ownership: "person_owned", scope, branches: [
    branch("Anonymous", []),
    branch("Basic", ["credentials.username", "credentials.password"], ["credentials.username"]),
    branch("Key", ["credentials.key", "credentials.keyReference.secretName"], []),
  ] };
  add(parts, "40", "Create Widget Link", "widgetLinks", {
    members: [chosen("linkType", 2, true), chosen("credentials.credentialType", 3), text("credentials.values"), text("credentials.username"), text("credentials.password"), text("credentials.key"), text("credentials.keyReference.secretName")],
    discriminators: scopedFirst ? [scoped, enclosing] : [enclosing, scoped],
  });
}

function withSchedule(parts, { values = ["Monthly"] } = {}) {
  add(parts, "41", "Create Widget Schedule", "widgetSchedules", {
    members: [{ name: "enabled", type: "boolean", required: true }, chosen("configuration.type", 4, true), text("configuration.startTime"), chosen("configuration.occurrence.occurrenceType", 5), { name: "configuration.occurrence.dayOfMonth", type: "integer", required: false }, text("configuration.occurrence.weekday")],
    discriminators: [
      { path: "configuration.type", ownership: "person_owned", branches: [branch("Daily", ["configuration.startTime"]), branch("Monthly", ["configuration.startTime", "configuration.occurrence.occurrenceType"])] },
      { path: "configuration.occurrence.occurrenceType", ownership: "person_owned", scope: { path: "configuration.type", values }, branches: [branch("DayOfMonth", ["configuration.occurrence.dayOfMonth"]), branch("OrdinalWeekday", ["configuration.occurrence.weekday"])] },
    ],
  });
}

function withRules(parts) {
  add(parts, "42", "Create Widget Rule", "widgetRules", {
    members: [{ name: "conditions", type: "array", required: true, items: { type: "object", members: [chosen("type", 6, true), text("targetProperty"), chosen("predicate.operator", 7), { name: "predicate.values", type: "array", required: false, items: { type: "string" } }, { name: "value", type: "boolean", required: false }] } }],
    discriminators: [
      { path: "conditions[].type", ownership: "person_owned", branches: [branch("Dynamic", ["conditions[].targetProperty", "conditions[].predicate.operator"]), branch("Static", ["conditions[].value"])] },
      { path: "conditions[].predicate.operator", ownership: "person_owned", scope: { path: "conditions[].type", values: ["Dynamic"] }, branches: [branch("AnyOf", ["conditions[].predicate.values"]), branch("NoneOf", ["conditions[].predicate.values"])] },
    ],
  });
}

function scopedFixture(change) {
  const corpus = fixture({ change });
  for (const [id, values] of Object.entries(ENUMS)) {
    mkdirSync(corpus.file("enum", id), { recursive: true });
    writeFileSync(corpus.file("enum", id, "enum.json"), JSON.stringify({ id: Number(id), type: "string", closed: true, values }));
  }
  return corpus;
}

test("a credential choice nested in a branch carries the enclosing selector and its values in contract order, and the branch out of scope stays as it is", (t) => {
  const corpus = scopedFixture(withCredentials);
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const [enclosing, scoped] = derived(corpus, "40").choices;
  assert.equal(enclosing.scope, undefined);
  assert.deepEqual(Object.keys(scoped), ["at", "choose", "applies", "scope", "selected_by", "branches", "basis"]);
  assert.deepEqual(scoped.scope, { member: "body:linkType", values: ["Personal", "Cloud"] });
  assert.equal(scoped.scope.member, enclosing.selected_by.member);
  assert.equal(scoped.at, "body:credentials");
  assert.equal(scoped.applies, "when-present");
  assert.deepEqual(scoped.branches.map((b) => b.value), ["Anonymous", "Basic", "Key", "OAuth2"]);
  const gateway = enclosing.branches.find((b) => b.value === "Gateway");
  assert.ok(gateway.members.includes(scoped.selected_by.member) && !scoped.scope.values.includes("Gateway"));
  assert.deepEqual(enclosing.branches.map((b) => b.value), ["Personal", "Cloud", "Gateway", "Automatic"]);
  assert.equal(derived(corpus, "4").choices[0].scope, undefined);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.choices.some((line) => /scope\.member/u.test(line) && /scope\.values/u.test(line) && /not offered/u.test(line) && /not sent/u.test(line)));
});

test("a deprecated value of a discriminator's enum that the contract lists no branch for is not offered as a branch", (t) => {
  const corpus = scopedFixture(withCredentials);
  t.after(corpus.remove);
  writeFileSync(corpus.file("enum", "2", "enum.json"), JSON.stringify({ id: 2, type: "string", closed: true, values: ["Cloud", "Gateway", "Personal"], deprecated_values: [{ value: "Automatic", reason: "The fixture's service no longer picks a link type itself." }] }));
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(derived(corpus, "40").choices[0].branches.map((b) => b.value), ["Personal", "Cloud", "Gateway"]);
  assert.equal(corpus.run("check").status, 0);
});

test("a schedule's occurrence choice is scoped to the monthly schedule, and an array-level choice to the selector of its own element", (t) => {
  const corpus = scopedFixture((parts) => { withSchedule(parts); withRules(parts); });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const schedule = derived(corpus, "41").choices;
  assert.deepEqual(schedule.map((choice) => [choice.at, choice.scope]), [
    ["body:configuration", undefined],
    ["body:configuration.occurrence", { member: "body:configuration.type", values: ["Monthly"] }],
  ]);
  const rule = derived(corpus, "42").choices;
  assert.deepEqual(rule.map((choice) => [choice.at, choice.scope]), [
    ["body:conditions[]", undefined],
    ["body:conditions[].predicate", { member: "body:conditions[].type", values: ["Dynamic"] }],
  ]);
  assert.equal(rule[1].scope.member, rule[0].selected_by.member);
  assert.equal(corpus.run("check").status, 0);
});

test("refuses a scope whose enclosing choice is not listed before it or does not exist, or names a value the enclosing choice does not offer, and writes nothing", (t) => {
  const cases = [
    ["choice_scope_enclosing_missing", (parts) => withCredentials(parts, { scopedFirst: true })],
    ["choice_scope_enclosing_missing", (parts) => withCredentials(parts, { scope: { path: "credentials.values", values: ["Cloud"] } })],
    ["choice_scope_value_unknown", (parts) => withSchedule(parts, { values: ["Monthly", "Weekly"] })],
  ];
  for (const [code, change] of cases) {
    const corpus = scopedFixture(change);
    t.after(corpus.remove);
    const before = snapshot(corpus.root);
    const refused = corpus.run("build");
    assert.equal(refused.status, 1);
    assert.ok(codes(refused).includes(code), refused.stdout);
    assert.deepEqual(codes(refused).filter((found) => found.startsWith("choice_")), [code]);
    assert.deepEqual(snapshot(corpus.root), before);
  }
});
