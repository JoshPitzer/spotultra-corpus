---
plane: Fabric
spotultra_id: "405"
operation_id: Items_DeleteKQLQueryset
capability: kql/kql-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 405 — Items_DeleteKQLQueryset

## Operation

DELETE `/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a single, already-identified KQL queryset from a Fabric workspace. By default, and unless the caller requests otherwise, the item is soft-deleted if the item type supports soft deletion, meaning it can potentially still be recovered rather than being immediately and permanently gone. The optional `hardDelete` parameter can be set to permanently delete the item instead, in which case it cannot be recovered.

## What it returns or changes

On success, the KQL queryset named by `kqlQuerysetId` is removed from the workspace; the response is a 200 OK with no content. Setting `hardDelete` to true changes the nature of the removal from a recoverable soft delete to a permanent, unrecoverable hard delete.

## Who can call it and at what scope

The effect is scoped to the single KQL queryset identified in the request, within the specified workspace, not tenant-wide. The caller must have write permissions for that KQL queryset. The caller needs the delegated scope KQLQueryset.ReadWrite.All or Item.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. Documented error codes include `ItemNotFound` (the item was not found), `InsufficientWorkspaceRole` (the caller lacks sufficient workspace role), `FeatureNotAvailable` and `UnsupportedItemType` (soft deletion unavailable or unsupported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), and `InvalidTargetItemStateForSoftDeletion` / `InvalidParentItemStateForSoftDeletion` (the item or its parent is in a state that blocks soft deletion).
