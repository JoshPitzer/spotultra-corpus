---
plane: Fabric
spotultra_id: "97"
operation_id: Tags_UpdateTag
capability: tags/tags/update
method: PATCH
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 97 — Tags_UpdateTag

## Operation

PATCH `/v1/admin/tags/{tagId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the specified existing tag, identified by its tag ID, changing its display name. The caller supplies a new `displayName` (up to 40 characters) in the request body; the tag's other properties, such as its scope, are unaffected.

This is a tenant-admin operation: its path is under `/v1/admin/` and it requires administrator rights. It modifies a single existing tag in place; it does not create a new tag and does not change which items or workspaces the tag is applied to.

## What it returns or changes

On success the response is 200 OK with the updated `Tag` object: `id`, the new `displayName`, and `scope` (unchanged). The only field that can be changed by this operation is the tag's `displayName`.

## Who can call it and at what scope

This is a tenant-admin operation: the tag being renamed is a tenant-wide (or domain-wide) object, not scoped to the caller's own workspace access. The caller must have administrator rights such as Fabric administrator. The required delegated scope is `Tenant.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal. A 429 response includes a `Retry-After` header. Documented error conditions include `EntityNotFound` (the tag ID does not exist), `EntityConflict` (a tag with the new display name already exists), and `InvalidInput` (an invalid tag display name was supplied). The display name is limited to 40 characters.
