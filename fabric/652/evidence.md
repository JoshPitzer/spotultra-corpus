---
plane: Fabric
spotultra_id: "652"
operation_id: Items_ListWarehouseSnapshots
capability: warehouse/warehouse-snapshot/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 652 — Items_ListWarehouseSnapshots

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` — the operation located by `"x-spotultra-spotultra-id": "652"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` (spec record)

Permissions: The caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].description`)

Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].description`)

URI parameters: `recursive` (query, boolean, optional) — "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].parameters[1].description`) `rootFolderId` (query, string uuid, optional) — "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].parameters[2].description`) `continuationToken` (query, string, optional) — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].parameters[3].description`)

Responses: 200 OK returns a `WarehouseSnapshots` object — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].responses["200"].description`) 429 Too Many Requests — rate limit exceeded, with a `Retry-After` header. Other status codes carry the common error code InvalidItemType ("Invalid item type" (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].responses.default.description`)).

`WarehouseSnapshots` object fields: `value` (array of WarehouseSnapshot) — "A list of Warehouse snapshots" (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["get"].summary`); `continuationToken` (string) — "The token for the next result set batch. If there are no more records, it's removed from the response" (`definitions["common.PaginatedResponse"].properties.continuationToken.description`); `continuationUri` (string) — "The URI of the next result set batch. If there are no more records, it's removed from the response." (`definitions["common.PaginatedResponse"].properties.continuationUri.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehousesnapshot/items/list-warehouse-snapshots

Returns a list of Warehouse snapshots from the specified workspace. This API supports pagination.

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots`, with optional parameters: `?recursive={recursive}&rootFolderId={rootFolderId}&continuationToken={continuationToken}`.

Each `WarehouseSnapshot` in the list carries `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` object (`WarehouseSnapshotProperties`) with `connectionString`, `parentWarehouseId`, and `snapshotDateTime`.

Example response for a list request against a workspace returns status 200 with a `value` array containing warehouse snapshot entries, each with its own `connectionString`, `parentWarehouseId`, and `snapshotDateTime`.

## Upstream change

The spec copy was brought to `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
