---
plane: Fabric
spotultra_id: "468"
operation_id: Items_ListMirroredWarehouses
capability: mirroring/mirrored-warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredWarehouses
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 468 — Items_ListMirroredWarehouses

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "468"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-warehouse.json` (spec record)

"Returns a list of mirrored warehouses from the specified workspace." (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].summary`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].description`)
Permissions: "The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].description`)
`recursive`: "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].parameters[1].description`)
`rootFolderId`: "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].parameters[2].description`)
Error codes: `InvalidItemType` — "Invalid item type." (`paths["/v1/workspaces/{workspaceId}/mirroredWarehouses"]["get"].responses.default.description`) A `429` response carries a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredwarehouse/items/list-mirrored-warehouses

Supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredWarehouses`, with optional `recursive`, `rootFolderId`, and `continuationToken` query parameters.
Response schema `MirroredWarehouses` returns a `value` array of `MirroredWarehouse` objects, each carrying the standard item fields: `id`, `displayName`, `description`, `type` (`MirroredWarehouse`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
The documented response's `value` items carry `id` and `workspaceId` (uuid strings), `displayName` and `description` (strings), `type` (`MirroredWarehouse` for this item, always present), and `sensitivityLabel.id` (uuid string).

## Upstream change

The spec copy was brought to `mirroredWarehouse/swagger.json` paths["/workspaces/{workspaceId}/mirroredWarehouses"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
