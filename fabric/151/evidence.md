---
plane: Fabric
spotultra_id: "151"
operation_id: Items_UpdateAppBackend
capability: apps/app-backends/update
method: PATCH
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 151 — Items_UpdateAppBackend

## Spec source

`tools/sources/authoring/apps/actions/app-backends.json` — the operation located by `"x-spotultra-spotultra-id": "151"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/app-backends.json` (spec record)

"Update the specified AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].summary`)
"The AppBackend item is currently in preview." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].description`)
"Updates the properties of the specified AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].description`)
Permissions: "The caller must have read and write permissions for the AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].description`)
URI parameters: `workspaceId` (path, required, uuid); `appBackendId` (path, required, uuid) — "The AppBackend ID." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].parameters[1].description`)
Responses: 200 OK returns the updated `AppBackend`; 429 Too Many Requests returns an `ErrorResponse` with `Retry-After`; other status codes return "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].responses.default.description`) or "InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/appbackend/items/update-app-backend

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/appBackends/{appBackendId}`.
Request body (`UpdateAppBackendRequest`): `displayName` (optional, string) — same naming constraints as create; `description` (optional, string, max 256 characters).
Example: a request body setting both optional strings `displayName` and `description` returns 200 with the updated item's `displayName`, `description`, the always-present `type` (string item type), and its `workspaceId` and `id` (both uuids).

## Service behaviour

The upstream spec marks both `displayName` and `description` optional and states no rule that a
request must send either. On 2026-12-17 (UTC), in a development tenant, this operation was sent
with the workspace and AppBackend IDs and an empty body. It answered 400 with error code
`InvalidInput`, the message `The request has an invalid input`, and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. The spec copy therefore
gives `appBackend.UpdateAppBackendRequest` `minProperties: 1`, and the contract's body root carries
`min_properties: 1`: a request must send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends/{appBackendId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
