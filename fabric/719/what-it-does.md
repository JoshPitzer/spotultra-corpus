---
plane: Fabric
spotultra_id: "719"
operation_id: RecoverableItems_DeleteRecoverableItem
capability: workspaces-folders/recoverable-items/delete-recoverable-item
method: DELETE
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 719 — RecoverableItems_DeleteRecoverableItem

## Operation

DELETE `/v1/workspaces/{workspaceId}/recoverableItems/{itemId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a recoverable (soft-deleted) item, identified by its ID, from
the specified workspace. Unlike letting the retention window expire, this makes the item
unrecoverable immediately.

## What it returns or changes

The response carries no body on success; the item is permanently removed.

## Who can call it and at what scope

The request is scoped to one workspace and one recoverable item within it. Both user identities
and service principal or managed identities are supported.

## Limitations

This is irreversible — the item can no longer be recovered afterward. The service enforces a
rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
