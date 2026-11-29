---
plane: Fabric
spotultra_id: "338"
operation_id: Items_DeleteGraphQuerySet
capability: graph/graph-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 338 — Items_DeleteGraphQuerySet

## Operation

DELETE `/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}` — fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific graph queryset from a Fabric workspace, identified by its item ID. By default it performs a soft delete if the item type supports it, meaning the item can potentially be recovered; the caller can instead request a hard delete, which permanently removes the item and cannot be undone.

## What it returns or changes

It changes tenant state: the named graph queryset is removed from the workspace, either permanently (hard delete) or in a recoverable soft-deleted state (default). The `hardDelete` query parameter controls which of these happens; when true, the item is permanently deleted and cannot be recovered, and when false or omitted, the item is soft-deleted if the item type supports it. A successful call returns no response body.

## Who can call it and at what scope

This is a write: it removes tenant state (an item) from the target workspace. Effects are scoped to that one workspace, not tenant-wide. The caller must have *write* permissions for the workspace. The required delegated scope is Item.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

Soft deletion may not be available for this item type, may be unsupported for this item type, or may be disabled by the tenant admin — the operation reports these as distinct error conditions rather than silently falling back. If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header.
