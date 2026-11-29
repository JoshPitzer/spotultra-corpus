---
plane: Fabric
spotultra_id: "639"
operation_id: Items_DeleteUserDataFunction
capability: user-data-functions/user-data-function/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 639 — Items_DeleteUserDataFunction

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "639"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

Deletes the specified UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/delete-user-data-function

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}`, with optional query parameter `hardDelete`.
`hardDelete` (boolean, optional): when set to `true`, the item is permanently deleted and cannot be recovered; when set to `false` or not specified, the item is soft-deleted if the item type supports it.
Response `200 OK`: request completed successfully, no body.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — this could be due to the soft deletion feature not being available; `UnsupportedItemType` — this could be due to the soft deletion feature not supported by the requested item type; `TenantSwitchDisabled` — this could be due to the soft deletion feature being disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in invalid states for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
