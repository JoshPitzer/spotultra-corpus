---
plane: Fabric
spotultra_id: "148"
operation_id: Items_CreateAppBackend
capability: apps/app-backends/create
method: POST
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 148 — Items_CreateAppBackend

## Spec source

`tools/sources/authoring/apps/actions/app-backends.json` — the operation located by `"x-spotultra-spotultra-id": "148"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/app-backends.json` (spec record)

"Create an AppBackend in the specified workspace." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["post"].summary`)
"The AppBackend item is currently in preview." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["post"].description`)
Permissions: "The caller must have a contributor workspace role." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/appBackends"]["post"].description`)
Limitations: "To create an AppBackend, the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/appBackends"]["post"].description`)
Request body (`CreateAppBackendRequest`): `displayName` (required, string) — "can't exceed 91 characters, can't use special characters (< > * % & : \ / ? # ! [ ] = @ ^ \" (`definitions["appBackend.CreateAppBackendRequest"].properties.displayName.description`) ' ; ( ) `), can't end with a period or space, and can't be a reserved name (master, msdb, model, tempdb, resource)"; `description` (optional, string, max 256 characters); `folderId` (optional, uuid) — "If not specified or null, the AppBackend is created with the workspace as its folder."; `sensitivityLabelSettings` (optional).

### https://learn.microsoft.com/en-us/rest/api/fabric/appbackend/items/create-app-backend

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/appBackends`.
URI parameters: `workspaceId` (path, required, uuid).
Responses: 201 Created returns the new `AppBackend`; 202 Accepted indicates provisioning in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers; 429 Too Many Requests returns an `ErrorResponse` with `Retry-After`; other status codes return errors "InvalidItemType", "ItemDisplayNameAlreadyInUse", "CorruptedPayload", "WorkspaceItemsLimitExceeded".
Example: a request body carrying only the required `displayName` and the optional `description` (both strings) returns a 201 with the new item's `id` (uuid), `displayName`, `description`, the always-present `type` (string item type) and `workspaceId` (uuid).

## Upstream change

The spec copy was brought to `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
