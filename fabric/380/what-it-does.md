---
plane: Fabric
spotultra_id: "380"
operation_id: OneLakeShortcuts_DeleteShortcut
capability: onelake/shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 380 — OneLakeShortcuts_DeleteShortcut

## Operation

DELETE `/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes exactly one OneLake shortcut from a specific Fabric item, identified by the path where the shortcut lives within the item and its name — passed as two separate path segments, `shortcutPath` and `shortcutName`, rather than a single shortcut identifier. It deletes only the shortcut object itself; the data at the shortcut's target — whether another OneLake location or an external system — is left unaffected. This mirrors how the underlying concept works: a shortcut is an independent reference to its target, not a copy of it, so removing the reference doesn't remove the data it pointed to.

## What it returns or changes

The call removes the named shortcut from the item's folder tree. Once deleted, the shortcut path no longer resolves and any path inside it becomes unavailable through that item — but the destination storage the shortcut pointed at is untouched. A successful call returns `200 OK` with no response body.

## Who can call it and at what scope

The effect is scoped to the single Fabric item named by `workspaceId` and `itemId`, and within it to the single shortcut named by `shortcutPath` and `shortcutName` — not tenant-wide. The caller needs the delegated scope `OneLake.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header. Deletion is not cascading beyond the shortcut object itself: the shortcut's target data is never removed by this operation, regardless of the caller's permissions on the target.
