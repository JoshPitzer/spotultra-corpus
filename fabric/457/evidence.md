---
plane: Fabric
spotultra_id: "457"
operation_id: Items_ListMirroredDatabases
capability: mirroring/mirrored-database/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 457 — Items_ListMirroredDatabases

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "457"` on the Fabric plane. The `parameters` array lists the required `workspaceId` path parameter and three optional query parameters: `recursive` (boolean), `rootFolderId` (uuid), and `continuationToken` (string). There is no `"in": "body"` parameter, consistent with the `GET` method. The operation carries `"x-ms-pageable": {"nextLinkName": "continuationUri"}`, confirming pagination support. The 200 response schema is `mirroredDatabase.MirroredDatabases`, an object with a `value` array of `mirroredDatabase.MirroredDatabase` items plus the inherited `continuationToken`/`continuationUri` fields from `common.PaginatedResponse`.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases"]["get"].description`)
`recursive`: "Lists items in a folder and its nested folders, or just a folder only... The default value is true." (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases"]["get"].parameters[1].description`)
`rootFolderId`: "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases"]["get"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/list-mirrored-databases

Returns a list of mirrored databases from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases`, with optional `recursive`, `rootFolderId`, and `continuationToken` query parameters.
Response `200 OK` returns `MirroredDatabases`, containing `value` (an array of `MirroredDatabase` objects with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties`) plus `continuationToken`/`continuationUri` for paging.
Each `MirroredDatabase.properties` includes `oneLakeTablesPath`, `sqlEndpointProperties` (with `connectionString`, `id`, `provisioningStatus`), and `defaultSchema`.
`429 Too Many Requests` returns a `Retry-After` header.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
