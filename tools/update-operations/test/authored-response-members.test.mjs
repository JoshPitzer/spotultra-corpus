import assert from "node:assert/strict";
import test from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { config } from "./support/fixture.mjs";

function generate(schema, definitions = {}) {
  return generateContract({
    definitions, method: "get", plane: "OneLake", id: "1", executionIdentity: "either", rules: config.contract,
    operation: {
      operationId: "Fixture_GetTable", "x-spotultra-full-path": "/fixture", "x-spotultra-host": "example.invalid",
      responses: { 200: { schema } },
    },
  }).response.variants[0];
}

test("authored response members preserve nested shapes, presence, nullable fields and enum definitions", () => {
  const values = { type: "string", values: ["DELTA"], closed: true };
  const schema = { type: "object", members: [
    { name: "format", type: "string", always_present: true, _enum: values },
    { name: "columns", type: "array", always_present: true, nullable: true, items: { type: "object", members: [
      { name: "type_name", type: "string", always_present: true },
      { name: "precision", type: "integer", always_present: false, format: "int32" },
      { name: "kind", type: "string", always_present: true, _enum: { ...values, closed: false } },
    ] } },
  ] };
  const before = structuredClone(schema);
  const result = generate(schema);
  assert.deepEqual(result.members[0], { name: "format", type: "string", always_present: true, enum: values });
  assert.equal(result.members[1].nullable, true);
  assert.deepEqual(result.members[1].items.members[0], { name: "type_name", type: "string", always_present: true });
  assert.equal(result.members[1].items.members[1].always_present, false);
  assert.equal(result.members[1].items.members[1].format, "int32");
  assert.equal(result.members[1].items.members[2].enum.closed, false);
  assert.deepEqual(schema, before);
  result.members[0].enum.values.push("OTHER");
  assert.deepEqual(schema, before);
});

test("standard properties remain authoritative when a legacy members description is also present", () => {
  const result = generate({ type: "object", members: [{ name: "legacy", type: "string", always_present: true }], properties: { current: { type: "integer" } }, required: ["current"] });
  assert.deepEqual(result.members, [{ name: "current", type: "integer", always_present: true }]);
});

test("references to authored response members retain the described schema", () => {
  const result = generate({ $ref: "#/definitions/Fixture" }, { Fixture: { type: "object", members: [{ name: "type_name", type: "string", always_present: true }] } });
  assert.deepEqual(result.members, [{ name: "type_name", type: "string", always_present: true }]);
});
