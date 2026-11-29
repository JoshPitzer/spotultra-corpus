import assert from "node:assert/strict";
import { test } from "node:test";
import { discriminators, matchKey, normalisedPath, queryKey, routeKey } from "../lib/compare/keys.mjs";

test("normalisedPath replaces placeholders, drops the query and lowercases", () => {
  assert.equal(normalisedPath("/v1/workspaces/{workspaceId}/Items/<ItemID>/?beta=true"), "/v1/workspaces/{}/items/{}");
  assert.equal(normalisedPath("/"), "/");
});

test("discriminators keep fixed query values only", () => {
  assert.deepEqual(discriminators("/x?comp=list&restype=container&_overload=read&top={top}"), ["comp=list", "restype=container"]);
});

test("matchKey follows the source's match mode", () => {
  const record = { method: "GET", pathKey: "/v1/widgets/{id}?beta=true", operationId: "Widgets_Get" };
  assert.equal(matchKey("path-with-query", record), "GET /v1/widgets/{}?beta=true");
  assert.equal(matchKey("path", record), "GET /v1/widgets/{}");
  assert.equal(matchKey("operation-id", record), "Widgets_Get");
});

test("route and query keys are built from the method, the normalised path and the given pairs", () => {
  assert.equal(routeKey("GET", "/v1/Widgets/{id}?beta=true"), "GET /v1/widgets/{}");
  assert.equal(queryKey("GET", "/v1/widgets?beta=false&comp=list", ["comp=list"]), "GET /v1/widgets?comp=list");
  assert.equal(queryKey("GET", "/v1/widgets?beta=false", []), "GET /v1/widgets");
});
