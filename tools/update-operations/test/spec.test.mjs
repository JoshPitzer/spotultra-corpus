import assert from "node:assert/strict";
import { test } from "node:test";
import { findOperation, placeOperation, pruneDefinitions } from "../lib/spec/authoring.mjs";
import { importBase } from "../lib/spec/base.mjs";
import { duplicateOperations } from "../lib/spec/duplicates.mjs";
import { importOperation } from "../lib/spec/import.mjs";
import { newAuthoring } from "../lib/spec/new-file.mjs";
import { pinOperation } from "../lib/spec/pin.mjs";
import { config } from "./support/fixture.mjs";

const rules = config.authoring;
const keys = rules.operationKeys;
const files = {
  "/specs/thing/swagger.json": { definitions: {} },
  "/specs/thing/definitions.json": {
    definitions: {
      Base: { type: "object", discriminator: "kind", properties: { kind: { type: "string" } } },
      Child: { type: "object", allOf: [{ $ref: "#/definitions/Base" }], "x-ms-discriminator-value": "child", properties: { size: { type: "integer" } } },
    },
  },
};
const resolver = { load: (file) => files[file] };
const entry = (schemaRef) => ({ file: "/specs/thing/swagger.json", method: "GET", pathKey: "/v1/things", operation: { operationId: "Things_Get", "x-ms-examples": {}, responses: { 200: { schema: { $ref: schemaRef } } } } });
const identity = { "x-spotultra-operation": "get", "x-spotultra-spotultra-id": "5", "x-spotultra-plane": "Fabric", "x-spotultra-host": "h" };

test("inlines referenced definitions under prefixed names, with their subtypes", () => {
  const imported = importOperation({ resolver, entry: entry("./definitions.json#/definitions/Base"), rules });
  assert.equal(imported.operation.responses[200].schema.$ref, "#/definitions/thing.Base");
  assert.deepEqual([...imported.definitions.keys()], ["thing.Base", "thing.Child"]);
  assert.equal(imported.operation["x-ms-examples"], undefined);
});

test("refuses a reference it cannot resolve", () => {
  assert.throws(() => importOperation({ resolver, entry: entry("./definitions.json#/definitions/Missing"), rules }), /Unresolved/);
});

function document() {
  return {
    swagger: "2.0",
    paths: { "/v1/things": { get: { operationId: "Things_Get", "x-spotultra-spotultra-id": "5", "x-spotultra-plane": "Fabric", responses: { 200: { schema: { $ref: "#/definitions/thing.Old" } } } } }, "/v1/other": { get: { "x-spotultra-spotultra-id": "6", "x-spotultra-plane": "Fabric", responses: { 200: { schema: { $ref: "#/definitions/thing.Shared" } } } } } },
    definitions: { "thing.Old": { type: "object" }, "thing.Shared": { type: "object", properties: { a: { type: "string", "x-spotultra-name-semantics": "display_name" } } }, "thing.Unused": { type: "object" } },
  };
}

function current(original) {
  return { pathKey: "/v1/things", method: "get", operation: original.paths["/v1/things"].get };
}

function imported({ method = "get", pathKey = "/v1/things", shared = { type: "object", properties: { a: { type: "string" }, b: { type: "string" } } } } = {}) {
  return { method, pathKey, operation: { operationId: "Things_Get", responses: { 200: { schema: { $ref: "#/definitions/thing.Shared" } } } }, definitions: new Map([["thing.Shared", shared]]) };
}

test("prunes only definitions the update made unreachable and pins an operation to its old definitions", () => {
  const original = document();
  const placed = placeOperation(structuredClone(original), { current: current(original), imported: imported(), identity, basePath: "/v1", rules });
  const pruned = pruneDefinitions(original, placed.document);
  assert.deepEqual(Object.keys(pruned.definitions), ["thing.Shared", "thing.Unused"]);
  const pinned = pinOperation(original, pruned, { plane: "Fabric", id: "6", suffix: "pinned", keys });
  assert.equal(pinned.paths["/v1/other"].get.responses[200].schema.$ref, "#/definitions/thing.Shared.pinned");
  assert.deepEqual(pinned.definitions["thing.Shared.pinned"], original.definitions["thing.Shared"]);
  assert.equal(pinOperation(original, original, { plane: "Fabric", id: "6", suffix: "pinned", keys }), original);
});

test("moves an operation to its new method and path without leaving the old entry behind", () => {
  for (const target of [{ method: "delete", pathKey: "/v1/things" }, { method: "post", pathKey: "/v1/things/new" }, { method: "get", pathKey: "/v1/things/new" }]) {
    const original = document();
    const placed = placeOperation(structuredClone(original), { current: current(original), imported: imported(target), identity, basePath: "/v1", rules });
    const found = Object.entries(placed.document.paths).flatMap(([pathKey, item]) => Object.entries(item).filter(([, operation]) => operation[keys.id] === "5").map(([method]) => `${method} ${pathKey}`));
    assert.deepEqual(found, [`${target.method} ${target.pathKey}`]);
    assert.ok(placed.document.paths["/v1/other"].get);
  }
});

test("reports an annotation on a definition that the update cannot carry over, and none when it can", () => {
  const original = document();
  const lost = placeOperation(structuredClone(original), { current: current(original), imported: imported({ shared: { type: "object", properties: { b: { type: "string" } } } }), identity, basePath: "/v1", rules }).lost;
  assert.deepEqual(lost, [{ at: "definitions.thing.Shared", pointer: "properties/a", key: "x-spotultra-name-semantics", value: "display_name" }]);
  const kept = placeOperation(structuredClone(original), { current: current(original), imported: imported(), identity, basePath: "/v1", rules });
  assert.deepEqual(kept.lost, []);
  assert.equal(kept.document.definitions["thing.Shared"].properties.a["x-spotultra-name-semantics"], "display_name");
});

test("chooses as base the candidate route most like the corpus operation", () => {
  const original = document();
  const candidate = (pathKey, description) => ({ file: "/specs/thing/swagger.json", method: "GET", pathKey, operation: { operationId: "Things_Get", description, responses: { 200: { schema: { $ref: "#/definitions/Old" } } } } });
  const corpusOperation = { ...current(original), operation: { ...original.paths["/v1/things"].get, description: "Released.", "x-spotultra-full-path": "/v1/things" } };
  const base = { resolver: { load: () => ({ definitions: { Old: { type: "object" } } }) }, candidates: () => [candidate("/v1/things?beta=true", "Beta."), candidate("/v1/things", "Released."), candidate("/v1/things?preview=true", "Released.")] };
  assert.equal(importBase({ base, current: corpusOperation, rules }).pathKey, "/v1/things");
  assert.equal(importBase({ base: null, current: corpusOperation, rules }), null);
});

test("finds two operations with one id in a spec copy the request changes or uses, and ignores others", () => {
  const original = document();
  const changed = structuredClone(original);
  changed.paths["/v1/things"].delete = { ...changed.paths["/v1/things"].get };
  const workspace = { config, specs: new Map([["a.json", changed], ["b.json", original]]), original: new Map([["a.json", original], ["b.json", original]]) };
  assert.deepEqual(duplicateOperations(workspace, new Set()), [{ spec: "a.json", operation: "Fabric 5" }]);
  const unchanged = { config, specs: new Map([["a.json", changed]]), original: new Map([["a.json", changed]]) };
  assert.deepEqual(duplicateOperations(unchanged, new Set()), []);
  assert.deepEqual(duplicateOperations(unchanged, new Set(["a.json"])), [{ spec: "a.json", operation: "Fabric 5" }]);
  assert.equal(findOperation(changed, "Fabric", "6", keys).pathKey, "/v1/other");
});

test("carries a parameter annotation to the parameter of the same name when upstream reorders them", () => {
  const original = document();
  original.paths["/v1/things"].get.parameters = [{ name: "a", in: "query", type: "string" }, { name: "resource", in: "query", type: "string", "x-spotultra-fixed-value": "file" }];
  const reordered = imported();
  reordered.operation.parameters = [{ name: "added", in: "query", type: "string" }, { name: "resource", in: "query", type: "string" }, { name: "a", in: "query", type: "string" }];
  const placed = placeOperation(structuredClone(original), { current: current(original), imported: reordered, identity, basePath: "/v1", rules });
  assert.deepEqual(placed.document.paths["/v1/things"].get.parameters.map((parameter) => parameter["x-spotultra-fixed-value"] ?? null), [null, "file", null]);
  const dropped = imported();
  dropped.operation.parameters = [{ name: "a", in: "query", type: "string" }];
  assert.deepEqual(placeOperation(structuredClone(original), { current: current(original), imported: dropped, identity, basePath: "/v1", rules }).lost, [{ at: "operation", pointer: "parameters/[name=resource]", key: "x-spotultra-fixed-value", value: "file" }]);
});

test("new authoring documents use the configured Swagger version", () => {
  const spec = "tools/sources/authoring/family/actions/example.json";
  assert.equal(newAuthoring(spec, config).swagger, "2.0");
  const authoring = { ...config.authoring, swagger: { ...config.authoring.swagger, version: "fixture" } };
  assert.equal(newAuthoring(spec, { ...config, authoring }).swagger, "fixture");
});

test("the configured exact-path bonus competes with a matching operation member", () => {
  const original = current(document());
  const first = { ...entry("#/definitions/Base"), pathKey: original.pathKey, operation: { operationId: "Other" } };
  const second = { ...first, pathKey: original.pathKey + "?preview=true", operation: { operationId: original.operation.operationId } };
  const base = { resolver, candidates: () => [first, second] };
  assert.equal(importBase({ base, current: original, rules }).pathKey, second.pathKey);
  const boosted = { ...rules, baseRanking: { ...rules.baseRanking, exactPath: 2 } };
  assert.equal(importBase({ base, current: original, rules: boosted }).pathKey, first.pathKey);
});
