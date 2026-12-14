import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const config = loadConfig();
const policy = {
  collection_path: "items",
  continuation_uri_path: "continuationUri",
  continuation_token_path: "continuationToken",
  token_query_parameter: "continuationToken",
  continuation_mode: "token_only",
  token_transform: "url_decode_then_single_quote",
};
const definitions = { Items: { type: "object", properties: { items: { type: "array", items: { type: "object", properties: { id: { type: "string" } } } }, continuationUri: { type: "string" }, continuationToken: { type: "string" } } } };
const operation = (extra = {}) => ({ operationId: "ListItems", "x-spotultra-full-path": "/v1/items", "x-spotultra-host": "example.invalid", parameters: [{ in: "query", name: "continuationToken", type: "string" }, { in: "query", name: "artifactTypes", type: "string" }], responses: { 200: { schema: { $ref: "#/definitions/Items" } } }, ...extra });
const generate = (op, rules = config.contract) => generateContract({ definitions, operation: op, method: "get", plane: "PowerBI", id: "1", executionIdentity: "either", rules });

test("keeps authored continuation policy instead of incomplete pageable hints and leaves caller filters available", () => {
  const authored = structuredClone(policy);
  const contract = generate(operation({ "x-spotultra-pagination": authored, "x-ms-pageable": { itemName: "wrong", nextLinkName: "wrong" } }));
  assert.deepEqual(contract.response.variants[0].pagination, policy);
  assert.deepEqual(contract.query_parameters.members.map((member) => member.name), ["artifactTypes"]);
  contract.response.variants[0].pagination.collection_path = "changed";
  assert.deepEqual(authored, policy);
});

test("uses the configured pagination annotation key", () => {
  const rules = { ...config.contract, paginationAnnotation: "fixture-pagination" };
  assert.deepEqual(generate(operation({ "fixture-pagination": policy }), rules).response.variants[0].pagination, policy);
  assert.equal(generate(operation(), rules).response.variants[0].pagination, undefined);
});

test("retains the existing activity-event authored token policy through regeneration", () => {
  const document = JSON.parse(fs.readFileSync(path.join(repositoryRoot, "tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json")));
  const found = findOperation(document, "PowerBI", "6", config.authoring.operationKeys);
  const contract = generateContract({ definitions: document.definitions, operation: found.operation, method: found.method, plane: "PowerBI", id: "6", executionIdentity: "either", rules: config.contract });
  const existing = JSON.parse(fs.readFileSync(path.join(repositoryRoot, "power-bi/6/operation-contract/operation-contract.json")));
  assert.deepEqual(contract.response.variants[0].pagination, existing.response.variants[0].pagination);
});
