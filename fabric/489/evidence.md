---
plane: Fabric
spotultra_id: "489"
operation_id: Items_ListMountedDataFactories
capability: data-factory/mounted-data-factory/list
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 489 — Items_ListMountedDataFactories

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "489"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/list-mounted-data-factories

Returns a list of mounted data factorys from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`recursive`: Lists items in a folder and its nested folders, or just a folder only. True lists all items in the folder and its nested folders; False lists only items in the folder. The default value is true.
`rootFolderId`: filters items to a specific root folder; if not provided, the workspace is used as the root folder.
Response 200 OK returns a `MountedDataFactories` object containing `continuationToken`, `continuationUri`, and `value` (an array of `MountedDataFactory` objects with fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`).
Response 429 Too Many Requests indicates the service rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes including `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
