---
plane: Fabric
spotultra_id: "639"
operation_id: Items_DeleteUserDataFunction
capability: user-data-functions/user-data-function/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 639 — Items_DeleteUserDataFunction

## Operation

DELETE `/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific, already-identified User Data Function item from a workspace. The item is named by its workspace ID and its own User Data Function ID; there is no listing or searching involved in this call itself, only the removal of the one item pointed to.

By default the item is soft-deleted, if the item type supports soft deletion, meaning it can potentially be recovered afterward. The caller can instead request a hard delete, which permanently removes the item with no possibility of recovery.

## What it returns or changes

A successful call (`200 OK`) removes the named User Data Function from the workspace and returns no body. The optional `hardDelete` query parameter changes the nature of the removal: `true` permanently deletes the item so it cannot be recovered, while `false` or omitting it performs a soft delete when the item type supports that feature.

## Who can call it and at what scope

The effect is scoped to the one User Data Function item named in the request, within the workspace named in the request — not tenant-wide. The caller must have *write* permissions for the User Data Function, and must hold the `Item.ReadWrite.All` delegated scope. Only the user identity is supported; service principals and managed identities are not supported for this operation.

## Limitations

Soft deletion may not be available or supported for this item type, or may be disabled by the tenant admin, in which case the deletion fails with an error rather than falling back silently. Common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — the user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature may not be available; `UnsupportedItemType` — soft deletion may not be supported by this item type; `TenantSwitchDisabled` — soft deletion may be disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in an Active state. A `429 Too Many Requests` response returns a `Retry-After` header.
