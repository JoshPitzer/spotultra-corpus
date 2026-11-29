---
plane: Fabric
spotultra_id: "628"
operation_id: Items_ListSQLEndpoints
capability: sql/sql-endpoint/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 628 — Items_ListSQLEndpoints

## Spec source

`tools/sources/authoring/sql/actions/sql-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "628"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-endpoint.json` (spec record)

Returns a list of SQL endpoints from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqlendpoint/items/list-sql-endpoints

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlEndpoints`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`recursive`: lists items in a folder and its nested folders, or just a folder only; the default value is true.
`rootFolderId`: filters items to a specific root folder; if not provided, the workspace is used as the root folder.
Response `SQLEndpoints` object contains a `value` array of `SQLEndpoint` items plus `continuationToken` and `continuationUri` for further pages.
Each `SQLEndpoint` includes `id`, `displayName`, `description`, `type`, `workspaceId`, and optional `sensitivityLabel`, `tags`, `defaultIdentity`, `folderId`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
