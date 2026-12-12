import assert from "node:assert/strict";
import { test } from "node:test";
import { config, identityTable, upstreamSwagger } from "./support/fixture.mjs";
import { SOURCE, SPEC, widgetScenario } from "./support/scenario.mjs";

const SECTIONS = "/workspaces/{workspaceId}/widgets/{widgetId}/sections/{path}";
const RESOURCES = ["section", "contextRoot", "group", "context", "content"];
const legacy = { ...config, authoring: { ...config.authoring, fixedQueryValues: undefined } };

function sectionOperation(operationId, resource, extra = []) {
  return {
    operationId,
    description: identityTable,
    parameters: [
      { name: "workspaceId", in: "path", required: true, type: "string", format: "uuid" },
      { name: "widgetId", in: "path", required: true, type: "string", format: "uuid" },
      { name: "path", in: "path", required: true, type: "string" },
      ...(resource === undefined ? [] : [{ name: "resource", in: "query", required: true, type: "string", description: `This operation requires the value \`${resource}\`.`, enum: RESOURCES, "x-ms-enum": { name: "SectionResource", modelAsString: true } }]),
      ...extra,
    ],
    responses: { 200: { description: "OK" } },
  };
}

function sectionsSwagger(routes) {
  const version = upstreamSwagger();
  for (const [query, operationId, resource, extra] of routes) {
    const key = `${SECTIONS}${query}`;
    version.swagger.paths[key] = { ...version.swagger.paths[key], get: sectionOperation(operationId, resource, extra) };
  }
  return version;
}

const GET_SECTION = ["?resource=section", "Sections_GetSection", "section"];
const GET_GROUP = ["?resource=group", "Sections_GetGroup", "group"];
const GET_CONTEXT = ["?resource=context", "Sections_GetContext", "context"];
const pointer = (query) => ({ file: "widget/swagger.json", pointer: `paths["${SECTIONS}${query}"].get` });
const add = (id, query, label) => ({ action: "add", plane: "fabric", id, spec: SPEC, label, upstream: pointer(query) });
const refresh = (id, query) => ({ action: "refresh", plane: "fabric", id, upstream: pointer(query) });
const equals = (value) => [{ location: "query", name: "resource", operator: "equals", value }];
const contractOf = (scenario, id) => scenario.json(`fabric/${id}/operation-contract/operation-contract.json`);
const sectionRoute = (scenario) => scenario.json("routing-index.json").entries.find((entry) => entry.path === `/v1${SECTIONS}`);
const specParameter = (scenario, query, name) => {
  const paths = scenario.json(SPEC).paths;
  const key = Object.keys(paths).find((candidate) => candidate.endsWith(`${SECTIONS}${query}`));
  return paths[key].get.parameters.find((parameter) => parameter.name === name);
};

test("adds two Fabric operations that differ by a fixed query value as selector options, and a third joins them", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), sectionsSwagger([GET_SECTION, GET_GROUP, GET_CONTEXT])] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  const commit = scenario.upstream.commits[1];
  const first = scenario.apply({ source: SOURCE, commit, operations: [add("230", GET_SECTION[0], "get-section"), add("231", GET_GROUP[0], "get-group")] });
  assert.equal(first.applied, true);
  const parameter = specParameter(scenario, GET_SECTION[0], "resource");
  assert.equal(parameter["x-spotultra-fixed-value"], "section");
  assert.equal(parameter.enum, undefined);
  assert.equal(parameter["x-ms-enum"], undefined);
  assert.equal(parameter.description, "This operation requires the value `section`.");
  assert.deepEqual(contractOf(scenario, "230").query_parameters.members, [{ name: "resource", type: "string", required: true, fixed_value: "section" }]);
  assert.deepEqual(contractOf(scenario, "231").query_parameters.members, [{ name: "resource", type: "string", required: true, fixed_value: "group" }]);
  assert.ok(!scenario.json("fabric/230/operation-contract/operation-contract-value-directory.json").members.some((record) => record.member === "query_parameters:resource"));
  assert.match(scenario.text("fabric/230/what-it-does.md"), /\npath: \/v1\/workspaces\/\{workspaceId\}\/widgets\/\{widgetId\}\/sections\/\{path\}\n/);
  assert.deepEqual(sectionRoute(scenario), { method: "GET", path: `/v1${SECTIONS}`, plane: "Fabric", selector_options: [{ id: "230", conditions: equals("section") }, { id: "231", conditions: equals("group") }] });
  scenario.commit();
  const second = scenario.apply({ source: SOURCE, commit, operations: [add("232", GET_CONTEXT[0], "get-context")] });
  assert.equal(second.applied, true);
  assert.deepEqual(sectionRoute(scenario).selector_options, [{ id: "230", conditions: equals("section") }, { id: "231", conditions: equals("group") }, { id: "232", conditions: equals("context") }]);
  scenario.commit();
  assert.deepEqual(scenario.apply({ source: SOURCE, commit, operations: [refresh("230", GET_SECTION[0]), refresh("231", GET_GROUP[0]), refresh("232", GET_CONTEXT[0])] }).files, []);
});

test("an operation imported without a fixed value gains it when refreshed alongside a new sibling", (t) => {
  const before = sectionsSwagger([GET_SECTION]);
  const scenario = widgetScenario({ versions: [upstreamSwagger(), before, sectionsSwagger([GET_SECTION, GET_GROUP])], snapshot: before });
  t.after(scenario.remove);
  scenario.useCommit(1);
  assert.equal(scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [add("230", GET_SECTION[0], "get-section")] }, { config: legacy }).applied, true);
  const old = contractOf(scenario, "230").query_parameters.members[0];
  assert.equal(old.fixed_value, undefined);
  assert.equal(typeof old.enum_ref, "number");
  assert.deepEqual(sectionRoute(scenario), { method: "GET", path: `/v1${SECTIONS}`, plane: "Fabric", id: "230" });
  scenario.commit();
  scenario.useCommit(2);
  const commit = scenario.upstream.commits[2];
  const result = scenario.apply({ source: SOURCE, commit, base: scenario.base.commits[0], operations: [add("231", GET_GROUP[0], "get-group"), refresh("230", GET_SECTION[0])] }, { baseCache: scenario.baseCache });
  assert.equal(result.applied, true);
  const parameter = specParameter(scenario, GET_SECTION[0], "resource");
  assert.equal(parameter["x-spotultra-fixed-value"], "section");
  assert.equal(parameter.enum, undefined);
  assert.deepEqual(contractOf(scenario, "230").query_parameters.members, [{ name: "resource", type: "string", required: true, fixed_value: "section" }]);
  assert.deepEqual(sectionRoute(scenario).selector_options, [{ id: "230", conditions: equals("section") }, { id: "231", conditions: equals("group") }]);
  assert.match(scenario.text("fabric/230/evidence.md"), /- `query_parameters\.members\[resource\]\.fixed_value`/);
  scenario.commit();
  assert.deepEqual(scenario.apply({ source: SOURCE, commit, base: scenario.base.commits[0], operations: [refresh("230", GET_SECTION[0]), refresh("231", GET_GROUP[0])] }, { baseCache: scenario.baseCache }).files, []);
});

test("refuses operations on one route that no flag or fixed query value tells apart", (t) => {
  const scenario = widgetScenario({ versions: [upstreamSwagger(), sectionsSwagger([GET_SECTION]), sectionsSwagger([GET_SECTION, GET_GROUP, ["", "Sections_List", undefined]])] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  assert.equal(scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [add("230", GET_SECTION[0], "get-section")] }, { config: legacy }).applied, true);
  scenario.commit();
  scenario.useCommit(2);
  const commit = scenario.upstream.commits[2];
  assert.throws(() => scenario.apply({ source: SOURCE, commit, operations: [add("231", GET_GROUP[0], "get-group")] }), /Fabric GET \/v1\/workspaces\/\{workspaceId\}\/widgets\/\{widgetId\}\/sections\/\{path\} would hold 230 and 231 with no beta or preview flag and no fixed query value \(x-spotultra-fixed-value\) to tell them apart/);
  assert.equal(scenario.status(), "");
  assert.throws(() => scenario.apply({ source: SOURCE, commit, operations: [refresh("230", GET_SECTION[0]), add("231", GET_GROUP[0], "get-group"), add("232", "", "list-sections")] }), /would hold 230 and 232 .*; Fabric GET .* would hold 231 and 232 /);
  assert.equal(scenario.status(), "");
});

test("keeps a released and beta twin as a flag entry, with a fixed value only for the non-release query member", (t) => {
  const beta = { name: "beta", in: "query", required: true, type: "boolean" };
  const scenario = widgetScenario({ versions: [upstreamSwagger(), sectionsSwagger([GET_GROUP, ["?resource=group&beta=true", "Sections_GetGroupBeta", "group", [beta]]])] });
  t.after(scenario.remove);
  scenario.useCommit(1);
  const result = scenario.apply({ source: SOURCE, commit: scenario.upstream.commits[1], operations: [add("230", GET_GROUP[0], "get-group"), add("231", "?resource=group&beta=true", "get-group-beta")] });
  assert.equal(result.applied, true);
  assert.deepEqual(sectionRoute(scenario), { method: "GET", path: `/v1${SECTIONS}`, plane: "Fabric", flag: "beta", options: [{ value: null, id: "230" }, { value: "true", id: "231" }] });
  assert.deepEqual(contractOf(scenario, "231").query_parameters.members, [{ name: "resource", type: "string", required: true, fixed_value: "group" }, { name: "beta", type: "boolean", required: true }]);
  assert.equal(specParameter(scenario, "?resource=group&beta=true", "beta")["x-spotultra-fixed-value"], undefined);
});
