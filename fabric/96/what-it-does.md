---
plane: Fabric
spotultra_id: "96"
operation_id: Tags_DeleteTag
capability: tags/tags/delete
method: DELETE
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 96 — Tags_DeleteTag

## Operation

DELETE `/v1/admin/tags/{tagId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes the specified tag, identified by its tag ID. Once deleted, the tag object no longer exists in the tenant or domain it belonged to.

This is a tenant-admin operation: its path is under `/v1/admin/` and it requires administrator rights. Deleting a tag removes the tag object itself; it is a destructive, tenant-wide (or domain-wide) change, distinct from unapplying a tag from one item or workspace, which only removes that one association and leaves the tag itself intact for use elsewhere.

## What it returns or changes

On success the response is 200 OK with no body — the tag no longer exists. No request body is sent; only the `tagId` path parameter is needed.

## Who can call it and at what scope

This is a tenant-admin operation: the tag being deleted is a tenant-wide (or domain-wide) object, not scoped to the caller's own workspace access. The caller must have administrator rights such as Fabric administrator. The required delegated scope is `Tenant.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 10 requests per one minute per principal — a lower rate limit than the other tag operations in this action file, which allow 25 per minute. A 429 response includes a `Retry-After` header. The documented error condition is `EntityNotFound` (the tag ID does not exist).
