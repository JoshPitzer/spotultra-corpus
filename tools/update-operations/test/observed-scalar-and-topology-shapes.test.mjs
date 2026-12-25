import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const config = loadConfig();
const index = read("index.json");

function contract(id, generated) {
  const published = read(`fabric/${id}/operation-contract/operation-contract.json`);
  if (!generated) return published;
  const source = read(index.ids.fabric[id].path);
  const found = findOperation(source, "Fabric", id, config.authoring.operationKeys);
  return generateContract({ definitions: source.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id, executionIdentity: published.execution_identity, rules: config.contract });
}

const named = (members, name) => members.find((member) => member.name === name);
const answer = (id, status, generated) => contract(id, generated).response.variants.find((variant) => variant.status === status);

function generatedFrom(value) {
  const schema = { type: "object", properties: { rows: { type: "array", items: { type: "object", properties: { value } } } } };
  const operation = { "x-spotultra-full-path": "/v1/widgets", operationId: "Widgets_Run", description: "", parameters: [{ in: "body", name: "body", schema }], responses: { 200: { description: "Done" } } };
  return named(generateContract({ definitions: {}, operation, method: "post", plane: "Fabric", id: "1", executionIdentity: "either", rules: config.contract }).body.members, "rows").items.members[0];
}

test("a schema marked as a dynamic scalar becomes one, and an unmarked one keeps its type", () => {
  assert.deepEqual(generatedFrom({ type: "object", "x-spotultra-dynamic-scalar": true }), { name: "value", type: "dynamic_scalar", required: false });
  assert.deepEqual(generatedFrom({ type: "object" }), { name: "value", type: "object", required: false });
  assert.deepEqual(generatedFrom({ type: "array", items: { "x-spotultra-dynamic-scalar": true } }).items, { type: "dynamic_scalar" });
});

for (const generated of [true, false]) {
  const side = generated ? "source" : "published";
  for (const id of ["370", "515"]) {
    test(`fabric/${id} takes a plain value for a job parameter (${side})`, () => {
      const { members } = named(contract(id, generated).body.members, "parameters").items;
      assert.deepEqual(named(members, "value"), { name: "value", type: "dynamic_scalar", required: true });
    });
  }
  test(`fabric/301 returns one column for an Expand operator and path segments as fields (${side})`, () => {
    const { members } = named(answer("301", 200, generated).members, "operators").items;
    assert.equal(named(members, "properties.column"), undefined);
    assert.equal(named(members, "properties.column.columnName").type, "string");
    const segments = { type: "object", members: [{ name: "field", type: "string", always_present: true }] };
    assert.deepEqual(named(members, "properties.column.columnPathSegments").items, segments);
    assert.deepEqual(named(named(members, "properties.conditions").items.members, "column.columnPathSegments").items, segments);
  });
  test(`fabric/301 asks of an aggregation only what both of its operators give, and accepts null where the service returned it (${side})`, () => {
    const topology = answer("301", 200, generated);
    const { members } = named(named(topology.members, "operators").items.members, "properties.aggregations").items;
    assert.deepEqual(members.filter((member) => member.always_present).map((member) => member.name), ["aggregateFunction", "column.columnName"]);
    assert.equal(named(members, "duration.value").type, "integer");
    assert.deepEqual([...topology.nullable_containers].sort(), ["destinations[].error", "operators[].properties.advancedSettings", "operators[].properties.window.properties.offset", "sources[].error"]);
  });
  for (const [id, prefix] of [["297", ""], ["301", "sources[]."]]) test(`fabric/${id} gives the values of a filter by its operator (${side})`, () => {
    const { discriminators } = answer(id, 200, generated);
    const path = `${prefix}properties.filters[]`;
    const typeOf = (operator) => discriminators.find((entry) => entry.path === `${path}.operatorType`).branches.find((branch) => branch.value === operator).member_types;
    const values = (items) => [{ path: `${path}.values`, type: "array", items }];
    const double = { type: "number", format: "double" };
    assert.deepEqual(typeOf("NumberIn"), values(double));
    assert.deepEqual(typeOf("NumberInRange"), values({ type: "array", items: double }));
    assert.deepEqual(typeOf("StringContains"), values({ type: "string" }));
  });
  test(`fabric/700 returns the member names seen on a create, and the reads keep theirs (${side})`, () => {
    const created = answer("700", 201, generated);
    assert.equal(named(created.members, "Id").format, "uuid");
    assert.equal(named(created.members, "Type").type, "integer");
    assert.equal(named(created.members, "id"), undefined);
    assert.deepEqual(created.nullable_containers, ["ItemReference", "LakehouseReference"]);
    assert.equal(named(answer("691", 200, generated).members, "id").format, "uuid");
  });
}
