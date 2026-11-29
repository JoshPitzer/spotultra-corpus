---
plane: Fabric
spotultra_id: "394"
operation_id: Items_DeleteKQLDatabase
capability: kql/kql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 394 — Items_DeleteKQLDatabase

## Operation

DELETE `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a specific KQL database, identified by its ID, from the workspace it belongs to. By default the item is soft-deleted if the item type supports soft deletion, meaning it can potentially be recovered afterward; setting the `hardDelete` query parameter to true instead permanently deletes the database so it cannot be recovered.

Deleting a KQL database removes the item itself; the operation targets exactly one database at a time, identified by its `kqlDatabaseId` within a given `workspaceId`.

## What it returns or changes

On success the response confirms the request completed, with no response body describing the deleted item. The tenant-state change is the removal (soft or permanent, depending on `hardDelete`) of the targeted KQL database from the workspace. The `hardDelete` parameter is the notable optional parameter: it switches the delete from recoverable (soft) to permanent (hard).

## Who can call it and at what scope

The effect is scoped to the single specified item: the caller must have *write* permissions for that particular KQL database, not a tenant-wide permission. The required delegated scopes are KQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Soft deletion may not be available for all scenarios: possible error conditions include the item not being found, the caller having insufficient workspace role, the soft deletion feature not being available, the item type not supporting soft deletion, soft deletion being disabled by the tenant admin, the item being in an invalid state for soft deletion, or the item's parent not being in an Active state.
