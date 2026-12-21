import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { attachRestatedInputs, restatedProblems } from "../derive-value-sources/restated-inputs.mjs";
import { fixture } from "./support/fixture.mjs";

const RECORDS = "response:value[]";
const OWN = `${RECORDS}.workspaceId`;
const NESTED = `${RECORDS}.target.workspaceId`;
const INPUT = "path_parameters:workspaceId";
const WORKSPACES = { operation: "fabric/3", records: RECORDS, identity: `${RECORDS}.id` };
const OTHER = { operation: "fabric/9", records: RECORDS, identity: `${RECORDS}.id` };
const uuid = (name) => ({ name, type: "string", format: "uuid" });

function unit({ memberText = "The workspace ID.", inputText = "The workspace ID.", inputs, conditions, parameters, specParameters = {}, rows = [], extraRecord = [] } = {}) {
  const contract = {
    path: "/v1/workspaces/{workspaceId}/widgets",
    response: { variants: [{ status: 200, members: [{ name: "value", type: "array", items: { type: "object", members: [
      uuid("id"), uuid("workspaceId"), uuid("homeWorkspaceId"),
      { name: "target", type: "object", members: [uuid("workspaceId")] },
      { name: "tags", type: "array", items: { type: "object", members: [uuid("workspaceId")] } },
      ...extraRecord,
    ] } }] }] },
  };
  const described = (description) => (description === null ? {} : { description });
  const spec = {
    parameters: specParameters,
    definitions: {
      Widgets: { properties: { value: { type: "array", items: { $ref: "#/definitions/Widget" } } } },
      Widget: { properties: {
        workspaceId: described(memberText), homeWorkspaceId: described(memberText),
        target: { properties: { workspaceId: described(memberText) } },
        tags: { type: "array", items: { properties: { workspaceId: described(memberText) } } },
      } },
    },
    operation: {
      parameters: parameters ?? [{ in: "path", name: "workspaceId", ...described(inputText) }],
      responses: { 200: { schema: { $ref: "#/definitions/Widgets" } } },
    },
  };
  const document = {
    members: inputs ?? [{ member: INPUT, kind: "identity", source: WORKSPACES }],
    lists: [{ records: RECORDS, conditions: conditions ?? [{ member: OWN, compare: "identity", resource: WORKSPACES }] }],
  };
  const rulings = { restated_inputs: rows.map((row) => ({ used: 0, ...row })) };
  const corpus = { operations: new Map([["fabric/1", { contract }]]) };
  const documents = new Map([["fabric/1", document]]);
  attachRestatedInputs(corpus, documents, new Map([["fabric/1", spec]]), rulings);
  const found = [];
  restatedProblems(corpus, rulings, documents, (op, member, code) => found.push(code));
  return { restates: document.lists[0].restates, rulings, problems: found };
}

const derived = (member = OWN, input = INPUT, evidence = "The workspace ID.") => [{ member, input, evidence, basis: "rule:restated-input" }];

test("a member of the record described in the input's own words restates it", () => {
  const { restates, problems } = unit();
  assert.deepEqual(restates, derived());
  assert.deepEqual(problems, []);
});

test("descriptions are compared with white space collapsed, and the evidence is the collapsed text", () => {
  assert.deepEqual(unit({ memberText: "  The workspace\n  ID. ", inputText: "The workspace ID." }).restates, derived());
});

test("an input described through a parameter reference of the specification is compared like an inline one", () => {
  const { restates } = unit({ parameters: [{ $ref: "#/parameters/WorkspaceIdParameter" }], specParameters: { WorkspaceIdParameter: { in: "path", name: "workspaceId", description: "The workspace ID." } } });
  assert.deepEqual(restates, derived());
});

test("a member or an input with no description, or a dangling parameter reference, restates nothing", () => {
  assert.equal(unit({ memberText: null }).restates, undefined);
  assert.equal(unit({ inputText: null }).restates, undefined);
  assert.equal(unit({ parameters: [{ $ref: "#/parameters/WorkspaceIdParameter" }] }).restates, undefined);
});

test("a member described in other words restates nothing", () => {
  assert.equal(unit({ memberText: "The related workspace ID." }).restates, undefined);
});

test("a member that fits two inputs restates neither", () => {
  const inputs = [{ member: INPUT, kind: "identity", source: WORKSPACES }, { member: "path_parameters:homeWorkspaceId", kind: "identity", source: WORKSPACES }];
  const parameters = [{ in: "path", name: "workspaceId", description: "The workspace ID." }, { in: "path", name: "homeWorkspaceId", description: "The workspace ID." }];
  assert.equal(unit({ inputs, parameters }).restates, undefined);
});

test("a query input or a path input of another kind is never restated", () => {
  const query = [{ member: "query_parameters:workspaceId", kind: "identity", source: WORKSPACES }];
  assert.equal(unit({ inputs: query, parameters: [{ in: "query", name: "workspaceId", description: "The workspace ID." }] }).restates, undefined);
  assert.equal(unit({ inputs: [{ member: INPUT, kind: "person" }] }).restates, undefined);
});

test("a member inside an object or an array, or whose resource is another list, is not derived", () => {
  const condition = (member, resource = WORKSPACES) => [{ member, compare: "identity", resource }];
  assert.equal(unit({ conditions: condition(NESTED) }).restates, undefined);
  assert.equal(unit({ conditions: condition(`${RECORDS}.tags[].workspaceId`) }).restates, undefined);
  assert.equal(unit({ conditions: condition(OWN, OTHER) }).restates, undefined);
});

const row = (extra = {}) => ({ id: "RI-TEST", operations: ["fabric/1"], records: RECORDS, member: "target.workspaceId", input: INPUT, reason: "The fixture's source states that the target of a widget is always its own workspace.", ...extra });

test("a ruling declares a member the rule leaves out, with its reason, at any depth outside arrays", () => {
  const { restates, rulings, problems } = unit({ rows: [row()] });
  assert.deepEqual(restates, [...derived(), { member: NESTED, input: INPUT, basis: "ruling:RI-TEST", reason: row().reason }]);
  assert.equal(rulings.restated_inputs[0].used, 1);
  assert.deepEqual(problems, []);
});

test("a ruling for a member the rule already declares is left unused", () => {
  const { restates, rulings } = unit({ rows: [row({ member: "workspaceId" })] });
  assert.deepEqual(restates, derived());
  assert.equal(rulings.restated_inputs[0].used, 0);
});

test("a ruling naming several operations is used when it declares on one, and adds nothing where the rule already declares the member or no such list is described", () => {
  const { restates, rulings, problems } = unit({ rows: [row({ member: "workspaceId", operations: ["fabric/1", "fabric/2"] }), row({ id: "RI-OTHER", operations: ["fabric/2", "fabric/1"] })] });
  assert.deepEqual(restates, [...derived(), { member: NESTED, input: INPUT, basis: "ruling:RI-OTHER", reason: row().reason }]);
  assert.deepEqual(rulings.restated_inputs.map((entry) => entry.used), [0, 1]);
  assert.deepEqual(problems, []);
});

test("a ruling for another operation or records is not applied", () => {
  for (const other of [{ operations: ["fabric/2"] }, { records: "response:other[]" }]) {
    const { restates, rulings } = unit({ rows: [row(other)] });
    assert.deepEqual(restates, derived());
    assert.equal(rulings.restated_inputs[0].used, 0);
  }
});

test("the check refuses a ruled member inside an array or a ruled input that is not a path identity", () => {
  assert.deepEqual(unit({ rows: [row({ member: "tags[].workspaceId" })] }).problems, ["restated_member_invalid"]);
  assert.deepEqual(unit({ rows: [row({ input: "query_parameters:workspaceId" })] }).problems, ["restated_input_invalid"]);
});

function withDescribedRecords(recordDescription) {
  return (parts) => {
    const records = parts.contracts[1].response.variants[0].members[0].items.members;
    records.push({ name: "target", type: "object", members: [{ name: "workspaceId", type: "string", format: "uuid" }] });
    parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.responses = { 200: { schema: { $ref: "#/definitions/Widgets" } } };
    Object.assign(parts.spec.definitions, {
      Widgets: { type: "object", properties: { value: { type: "array", items: { $ref: "#/definitions/Widget" } } } },
      Widget: { type: "object", properties: { workspaceId: { type: "string", description: recordDescription }, target: { $ref: "#/definitions/Target" } } },
      Target: { type: "object", properties: { workspaceId: { type: "string", description: "The workspace ID." } } },
    });
  };
}

const read = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));

test("a direct member of the records that the source describes in the input's own words restates that input; a nested member does not", (t) => {
  const corpus = fixture({ change: withDescribedRecords("The workspace ID.") });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const [list] = read(corpus, "1").lists;
  assert.ok(list.conditions.some((condition) => condition.member === NESTED && condition.compare === "identity"));
  assert.deepEqual(list.restates, derived());
  assert.equal(corpus.run("check").status, 0);
  const rules = JSON.parse(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"));
  assert.ok(rules.sets.some((line) => /restates/u.test(line) && /says nothing either way/u.test(line)));
});

test("a member of the same kind that the source describes in other words restates nothing", (t) => {
  const corpus = fixture({ change: withDescribedRecords("The related workspace ID.") });
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  assert.equal(read(corpus, "1").lists[0].restates, undefined);
});

test("a ruling declares a member in the published file and passes the check; a redundant or invalid ruling fails", (t) => {
  const ruled = (extra) => (parts) => { withDescribedRecords("The workspace ID.")(parts); parts.rulings.restated_inputs.push(row(extra)); };
  const corpus = fixture({ change: ruled({}) });
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  assert.deepEqual(read(corpus, "1").lists[0].restates.map((entry) => [entry.member, entry.basis]), [[OWN, "rule:restated-input"], [NESTED, "ruling:RI-TEST"]]);
  assert.equal(corpus.run("check").status, 0);
  const redundant = fixture({ change: ruled({ member: "workspaceId" }) });
  t.after(redundant.remove);
  assert.equal(redundant.run("build").status, 1);
  const invalid = fixture({ change: ruled({ operations: [] }) });
  t.after(invalid.remove);
  const result = invalid.run("build");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /restated_input_ruling_invalid/u);
});

function problemsFor(corpus, mutate) {
  const document = read(corpus, "1");
  mutate(document.lists[0]);
  const contract = JSON.parse(readFileSync(corpus.file("fabric", "1", "operation-contract", "operation-contract.json"), "utf8"));
  const found = [];
  restatedProblems({ operations: new Map([["fabric/1", { contract }]]) }, { restated_inputs: [] }, new Map([["fabric/1", document]]), (op, member, code) => found.push(code));
  return found;
}

test("the check refuses a restated member or input the rule could not have given", (t) => {
  const corpus = fixture({ change: withDescribedRecords("The workspace ID.") });
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  assert.deepEqual(problemsFor(corpus, () => {}), []);
  for (const [mutate, code] of [
    [(list) => { list.restates[0].member = NESTED; }, "restated_member_invalid"],
    [(list) => { list.restates.push({ ...list.restates[0] }); }, "restated_member_repeated"],
    [(list) => { list.restates[0].input = "query_parameters:workspaceId"; }, "restated_input_invalid"],
    [(list) => { list.conditions.find((condition) => condition.member === OWN).resource.operation = "fabric/2"; }, "restated_source_differs"],
    [(list) => { list.restates[0].basis = "rule:child-list"; }, "restated_basis_invalid"],
    [(list) => { list.restates[0].basis = "ruling:RI-MISSING"; }, "restated_basis_invalid"],
    [(list) => { delete list.restates[0].evidence; list.restates[0].reason = "A reason the rule never gives."; }, "restated_basis_invalid"],
  ]) assert.deepEqual(problemsFor(corpus, mutate), [code], code);
});
