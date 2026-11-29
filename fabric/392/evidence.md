---
plane: Fabric
spotultra_id: "392"
operation_id: Items_ListKQLDatabases
capability: kql/kql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 392 — Items_ListKQLDatabases

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "392"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/list-kql-databases

Returns a list of KQL databases from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
`recursive`: Lists items in a folder and its nested folders, or just a folder only. True lists all items in the folder and its nested folders; False lists only items in the folder. The default value is true.
`rootFolderId`: filters items to a specific root folder; if not provided, the workspace is used as the root folder.
200 OK response returns a `KQLDatabases` object with a `value` array of `KQLDatabase` items and pagination fields `continuationToken` / `continuationUri`.
Each `KQLDatabase` includes `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (`parentEventhouseItemId`, `queryServiceUri`, `ingestionServiceUri`, `databaseType`).
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error code `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
