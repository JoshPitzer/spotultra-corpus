import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { swaggerSignature } from "../lib/upstream/signature.mjs";
import { createResolver, swaggerOperations } from "../lib/upstream/swagger.mjs";
import { config, fixtures } from "./helpers.mjs";

const file = path.join(fixtures, "swagger", "swagger.json");
const polymorphic = path.join(fixtures, "swagger", "polymorphic.json");
const format = config.formats.swagger;

test("operations come from paths and x-ms-paths with the base path applied", () => {
  const operations = swaggerOperations(file, createResolver());
  assert.deepEqual(
    operations.map((entry) => `${entry.method} ${entry.pathKey}`),
    ["GET /v1/workspaces/{workspaceId}/widgets", "POST /v1/workspaces/{workspaceId}/widgets", "GET /v1/workspaces/{workspaceId}/widgets?beta=true"],
  );
});

test("signatures resolve references across files, allOf, bodies and numeric responses", () => {
  const resolver = createResolver();
  const [list, create] = swaggerOperations(file, resolver);
  assert.deepEqual(swaggerSignature(list, resolver, format), {
    parameters: ["path:workspaceId!", "query:continuationToken"],
    body: [],
    responses: { 200: ["continuationToken", "value!"], 429: ["errorCode", "message"] },
    longRunning: false,
    subtypes: { body: [], responses: {} },
  });
  assert.deepEqual(swaggerSignature(create, resolver, format), {
    parameters: ["path:workspaceId!"],
    body: ["colour", "displayName!"],
    responses: { 201: ["colour", "displayName", "id!"] },
    longRunning: true,
    subtypes: { body: [], responses: {} },
  });
});

test("discriminator subtypes add their own members, named by discriminator value or definition name", () => {
  const resolver = createResolver();
  const [list, create] = swaggerOperations(polymorphic, resolver);
  const created = swaggerSignature(create, resolver, format);
  assert.deepEqual(created.body, ["connectivityType!", "displayName!"]);
  assert.deepEqual(created.subtypes, { body: ["CreateGatewayConnectionRequest.gatewayId", "ShareableCloud.allowConnectionUsageInGateway!"], responses: {} });
  assert.equal(created.longRunning, true);
  assert.deepEqual(swaggerSignature(list, resolver, format).subtypes.responses, { 200: ["CreateGatewayConnectionRequest.gatewayId", "ShareableCloud.allowConnectionUsageInGateway!"] });
});

test("the long-running keys come from the configuration", () => {
  const resolver = createResolver();
  const [, create] = swaggerOperations(polymorphic, resolver);
  assert.equal(swaggerSignature(create, resolver, { ...format, longRunning: ["x-ms-long-running-operation"] }).longRunning, false);
});

test("an unresolvable parameter reference is skipped, an unresolvable schema reference fails", () => {
  const resolver = createResolver();
  const entry = { file, sharedParameters: [], operation: { parameters: [{ $ref: "#/parameters/Missing" }], responses: {} } };
  assert.deepEqual(swaggerSignature(entry, resolver, format).parameters, []);
  const broken = { ...entry, operation: { responses: { 200: { schema: { $ref: "#/definitions/Missing" } } } } };
  assert.throws(() => swaggerSignature(broken, resolver, format), /Unresolved \$ref/);
});
