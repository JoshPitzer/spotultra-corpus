---
plane: Fabric
spotultra_id: "657"
operation_id: Items_ListWarehouses
capability: warehouse/warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 657 — Items_ListWarehouses

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "657"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse.json` (spec record)

Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/warehouses"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses"]["get"].description`)
`recursive`: "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/warehouses"]["get"].parameters[1].description`)
`rootFolderId`: "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/warehouses"]["get"].parameters[2].description`)
`continuationToken`: "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/warehouses"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/list-warehouses

Returns a list of warehouses from the specified workspace. This API supports pagination.
Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
Response 200 returns a `Warehouses` object: a `value` array of `Warehouse` objects, plus `continuationToken` and `continuationUri` for paging through additional result pages.
Each returned `Warehouse` includes `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel`, `defaultIdentity`, and a `properties` object with `connectionString`, `createdDate`, `lastUpdatedTime`, and `collationType`.
Response 429 indicates the service rate limit was exceeded and returns a `Retry-After` header stating how long to wait before retrying.
Other status codes include the common error code `InvalidItemType - Invalid item type.`

## Upstream change

The spec copy was brought to `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
