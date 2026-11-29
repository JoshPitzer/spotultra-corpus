---
plane: Fabric
spotultra_id: "147"
operation_id: Items_ListAppBackends
capability: apps/app-backends/list
method: GET
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 147 — Items_ListAppBackends

## Spec source

`tools/sources/authoring/apps/actions/app-backends.json` — the operation located by `"x-spotultra-spotultra-id": "147"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/app-backends.json` (spec record)

"List AppBackends in the specified workspace." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].summary`)
"The AppBackend item is currently in preview." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].description`)
"Lists AppBackends in the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].description`)
Permissions: "The caller must have a viewer workspace role." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `recursive` (query, optional, boolean) — "Indicates whether to list items recursively. If true, lists items in the folder and all nested folders. If false, lists only the items directly within the folder. Default is true." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].parameters[1].description`); `rootFolderId` (query, optional, uuid) — "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].parameters[2].description`); `continuationToken` (query, optional, string) — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].parameters[3].description`)
Responses: 200 OK returns an `AppBackends` object; 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "InvalidItemType - Invalid item type." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/appbackend/items/list-app-backends

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/appBackends`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
`AppBackend` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
`AppBackends` fields: `value` (array of `AppBackend`), `continuationToken`, `continuationUri` — both removed once no more records remain.
Example response shows a 200 with a `value` array of AppBackend records, each carrying `id` (uuid), `displayName` and `description` (strings), the always-present `type` (string item type) and `workspaceId` (uuid).

## Upstream change

The spec copy was brought to `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
