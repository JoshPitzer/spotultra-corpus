import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import test from "node:test";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? fileURLToPath(new URL("../../", import.meta.url));
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
test("the create has an operation-specific refusal for only the observed literal", () => {
  const source = read("fabric/677/operation-contract/operation-contract-value-source.json");
  const refusal = source.service_refusals;
  assert.equal(refusal.length, 1);
  assert.equal(refusal[0].member, "body:definition.format");
  assert.deepEqual(refusal[0].values, ["PaginatedReportDefinition"]);
  assert.equal(refusal[0].http_status, 400);
  assert.equal(refusal[0].error_code, "InvalidDefinitionFormat");
  const directory = read("fabric/677/operation-contract/operation-contract-value-directory.json");
  const instruction = directory.members.find(member => member.member === refusal[0].member).instruction;
  for (const advice of [instruction, refusal[0].correction]) assert.match(advice, /omit `?definition\.format/i);
  assert.match(refusal[0].correction, /definition\.parts/);
});
test("published format choices stay closed and shared; no new alternative is invented", () => {
  const enumeration = read("enum/309/enum.json");
  assert.equal(enumeration.closed, true);
  assert.deepEqual(enumeration.values, ["PaginatedReportDefinition"]);
  const mapping = read("enum/309/mapping.json");
  for (const operation of ["fabric/677", "fabric/679"]) assert.ok(mapping.usage.some((use) => use.plane_id === operation && use.member === "body:definition.format"));
});
test("omission remains available and required definition parts remain required", () => {
  const contract = read("fabric/677/operation-contract/operation-contract.json");
  const format = contract.body.members.find((member) => member.name === "definition.format");
  assert.equal(format.required, false);
  assert.equal(format.enum_ref, 309);
  const parts = contract.body.members.find((member) => member.name === "definition.parts");
  assert.equal(parts.required, true);
  assert.equal(parts.type, "array");
  assert.equal(parts.items.members.find((member) => member.name === "payloadType").enum_ref, 272);
});
test("source rulings keep create and update evidence separate", () => {
  const rulings = read("tools/rulings/value-source-rulings.json").service_refusals;
  const create = rulings.filter((rule) => rule.operation === "fabric/677");
  const update = rulings.filter((rule) => rule.operation === "fabric/679");
  assert.equal(create.length, 1);
  assert.equal(update.length, 1);
  assert.notEqual(create[0].id, update[0].id);
  assert.equal(update[0].id, "SR-PAGINATED-REPORT-FORMAT");
});
