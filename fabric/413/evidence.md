---
plane: Fabric
spotultra_id: "413"
operation_id: Items_GetLakehouse
capability: lakehouse/lakehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 413 — Items_GetLakehouse

## Spec source

`tools/sources/authoring/lakehouse/actions/lakehouse.json` — the operation located by `"x-spotultra-spotultra-id": "413"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/lakehouse.json` (spec record)

"Returns properties of the specified lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["get"].summary`)
"Permissions: The caller must have read permissions for the lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["get"].description`)
"Required Delegated Scopes: Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["get"].description`)
Common error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/items/get-lakehouse

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
A successful call returns `200 OK` with a `Lakehouse` object with fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel`, `defaultIdentity`, `properties` (`oneLakeTablesPath`, `oneLakeFilesPath`, `defaultSchema` (present only when the lakehouse has schemas enabled), and `sqlEndpointProperties` with `connectionString`, `id`, `provisioningStatus`).
`429 Too Many Requests` signals that the service rate limit has been exceeded and comes with a `Retry-After` header.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
