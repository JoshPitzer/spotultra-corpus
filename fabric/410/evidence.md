---
plane: Fabric
spotultra_id: "410"
operation_id: Items_ListLakehouses
capability: lakehouse/lakehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 410 — Items_ListLakehouses

## Spec source

`tools/sources/authoring/lakehouse/actions/lakehouse.json` — the operation located by `"x-spotultra-spotultra-id": "410"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/lakehouse.json` (spec record)

"Returns a list of lakehouses from the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].description`)
"Permissions: The caller must have a viewer workspace role." (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].description`)
"Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].description`)
Query parameters: `recursive` ("Lists items in a folder and its nested folders, or just a folder only... The default value is true" (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].parameters[1].description`)), `rootFolderId` ("filter items based on a specific root folder. If not provided, the workspace is used as the root folder" (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].parameters[2].description`)), `continuationToken` ("A token for retrieving the next page of results" (`paths["/v1/workspaces/{workspaceId}/lakehouses"]["get"].parameters[3].description`)).
`LakehouseProperties` fields: `oneLakeTablesPath`, `oneLakeFilesPath`, `defaultSchema` ("returned only for schema enabled lakehouse" (`definitions["lakehouse.LakehouseProperties"].properties.defaultSchema.description`)), `sqlEndpointProperties` (`connectionString`, `id`, `provisioningStatus`).

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/items/list-lakehouses

Supported Microsoft Entra identities: users, service principals and managed identities.
Response schema `Lakehouses`: `value` (array of `Lakehouse`), `continuationToken`, `continuationUri` — the token and URI for fetching the next batch of results, both dropped from the response once no records remain.
`Lakehouse` object fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel`, `defaultIdentity`, `properties`.
Calls beyond the service's rate limit fail with `429 Too Many Requests`, and that response puts `Retry-After` among its headers.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
