---
plane: Fabric
spotultra_id: "459"
operation_id: Items_DeleteMirroredDatabase
capability: mirroring/mirrored-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 459 — Items_DeleteMirroredDatabase

## Operation

DELETE `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one specific mirrored database item, identified by `mirroredDatabaseId`, from the given workspace. This removes the Fabric item itself — the mirroring configuration and its representation in the workspace — not just the mirrored data it produced in OneLake.

By default the item is soft-deleted, if the item type supports soft deletion, meaning it may be recoverable for a period rather than being immediately and permanently removed. Setting the optional `hardDelete` query parameter to `true` performs a permanent deletion that cannot be recovered.

## What it returns or changes

Removes the specified mirrored database item from the workspace. A successful call returns `200 OK` with no response body. There is no return payload to describe beyond the status of the deletion itself.

## Who can call it and at what scope

The effect is scoped to the single mirrored database identified in the path, within the specified workspace — not tenant-wide. The caller must have *write* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

A `429` response includes a `Retry-After` header. Common errors: `ItemNotFound` — the item doesn't exist; `InsufficientWorkspaceRole` — the caller lacks sufficient workspace role; `FeatureNotAvailable` — soft deletion may not be available; `UnsupportedItemType` — soft deletion may not be supported for this item type; `TenantSwitchDisabled` — soft deletion may be disabled tenant-wide; `InvalidTargetItemStateForSoftDeletion` — the item is in a state that blocks soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent is not in an Active state.
