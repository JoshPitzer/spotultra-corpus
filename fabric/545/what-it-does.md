---
plane: Fabric
spotultra_id: "545"
operation_id: Items_UpdateOrgAppAudience
capability: apps/org-app-audiences/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 545 — Items_UpdateOrgAppAudience

## Operation

PATCH `/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one existing OrgAppAudience, identified by its `orgAppAudienceId` within a workspace. It changes the item's display name and/or description in place; the item's identity, workspace location, and underlying definition content are not affected by this call.

## What it returns or changes

The request body can carry a new `displayName` and/or a new `description` (up to 256 characters); the tenant state that changes is exactly those fields on the named OrgAppAudience. A successful call returns `200 OK` with the updated `OrgAppAudience` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single OrgAppAudience named in the request, within its workspace, not tenant-wide: the caller must hold read and write permissions on that specific item. The required delegated scope is `Item.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header. If the item doesn't exist, the call fails with `ItemNotFound`; a malformed update request fails with `InvalidRequest`. This operation changes only display name and description — it does not touch the item's public definition content.
