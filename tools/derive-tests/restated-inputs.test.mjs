import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { restatedProblems } from "../derive-value-sources/restated-inputs.mjs";
import { fixture } from "./support/fixture.mjs";

const RECORDS = "response:value[]";
const OWN = `${RECORDS}.workspaceId`;
const NESTED = `${RECORDS}.target.workspaceId`;
const INPUT = "path_parameters:workspaceId";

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
  assert.deepEqual(list.restates, [{ member: OWN, input: INPUT, evidence: "The workspace ID.", basis: "rule:restated-input" }]);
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

function problemsFor(corpus, mutate) {
  const document = read(corpus, "1");
  mutate(document.lists[0]);
  const contract = JSON.parse(readFileSync(corpus.file("fabric", "1", "operation-contract", "operation-contract.json"), "utf8"));
  const found = [];
  restatedProblems({ operations: new Map([["fabric/1", { contract }]]) }, new Map([["fabric/1", document]]), (op, member, code) => found.push(code));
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
  ]) assert.deepEqual(problemsFor(corpus, mutate), [code], code);
});
