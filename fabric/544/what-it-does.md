---
plane: Fabric
spotultra_id: "544"
operation_id: Items_GetOrgAppAudience
capability: apps/org-app-audiences/get
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 544 — Items_GetOrgAppAudience

## Operation

GET `/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the properties of one specific OrgAppAudience, identified by its `orgAppAudienceId` within a workspace. It returns that single item's current state rather than any listing of multiple items.

## What it returns or changes

The response is the `OrgAppAudience` object: its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity` (the item's default identity, which can be a tenant, group, service principal, service principal profile, or user principal), item-specific `properties` (including a `oneLakeRootPath` pointing to the item's OneLake storage location), any applied `tags`, and `sensitivityLabel` when one has been applied. Nothing in the tenant is changed — this is a read-only lookup.

## Who can call it and at what scope

Results are scoped to the single OrgAppAudience named in the request, not tenant-wide: the caller must hold read permissions on that specific item. The required delegated scope is `Item.Read.All` or `Item.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header. If the item doesn't exist or the caller can't find it, the call fails with an `ItemNotFound` error rather than returning an empty result. No preview/beta flag or plan restriction is stated for this operation.
