import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { readText } from "../lib/files.mjs";
import { documentEndpoints } from "../lib/upstream/endpoint-docs.mjs";
import { fixtures } from "./helpers.mjs";

const bases = { "<BaseUrl>": { iceberg: "/iceberg", delta: "/delta" }, "https://onelake.table.fabric.microsoft.com": "" };

test("interface lines are read with the base that the file's family names", () => {
  const file = "docs/iceberg-table-apis-overview.md";
  const endpoints = documentEndpoints(readText(path.join(fixtures, file)), file, bases);
  assert.deepEqual(
    endpoints.map((endpoint) => `${endpoint.method} ${endpoint.pathKey} @${endpoint.line}`),
    [
      "GET /iceberg/v1/config @5",
      "GET /iceberg/v1/<Prefix>/namespaces/<SchemaName>/tables/<TableName> @9",
      "GET /api/v2/{workspaceId}/{itemId}/endpoints @22",
    ],
  );
});

test("placeholders with spaces stay one path segment", () => {
  const file = "docs/delta-table-apis-overview.md";
  const [endpoint] = documentEndpoints(readText(path.join(fixtures, file)), file, bases);
  assert.equal(endpoint.pathKey, "/delta/<WorkspaceName_or_WorkspaceID>/<ItemName_or_ItemID>/api/2.1/unity-catalog/schemas/<SchemaName>");
});
