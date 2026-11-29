---
plane: Fabric
spotultra_id: "287"
operation_id: Items_DeleteEventstream
capability: eventstream/eventstream/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 287 — Items_DeleteEventstream

## Operation

DELETE `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific eventstream, identified by its ID, from a workspace. By default the item is soft-deleted where the item type supports it, meaning it can potentially be recovered; the caller can instead request a hard delete, which permanently removes the item with no recovery.

## What it returns or changes

A successful call removes the named eventstream from the workspace (or moves it to a soft-deleted state, depending on the `hardDelete` flag). The `hardDelete` query parameter, when set to true, makes the deletion permanent and unrecoverable; when false or omitted, the item is soft-deleted if the item type supports that feature. There is no response body on success beyond the 200 status.

## Who can call it and at what scope

The effect is scoped to the single eventstream and workspace named in the request, not tenant-wide: the caller must hold *write* permissions on that specific eventstream. The required delegated scope is Eventstream.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

Deletion fails if the item cannot be found, if the caller's workspace role is insufficient, or if soft deletion is requested but unavailable — for example because the item type doesn't support it, a tenant administrator has disabled the soft-deletion feature, or the item or its parent item is in an invalid state for soft deletion. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded.
