---
plane: Fabric
spotultra_id: "618"
operation_id: Items_DeleteSQLDatabase
capability: sql/sql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 618 — Items_DeleteSQLDatabase

## Operation

DELETE `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a specific SQL database item from a workspace. By default the database is soft-deleted, if the item type supports soft deletion, meaning it may remain recoverable for a period rather than being immediately and permanently destroyed. Setting the `hardDelete` query parameter to `true` instead permanently deletes the database with no possibility of recovery.

## What it returns or changes

The named SQL database is removed from the workspace's active item list. On success the response is HTTP 200 with no body. Depending on how the delete was performed and whether soft deletion is supported and enabled for the tenant, the database may become recoverable for a time (via the workspace's restorable-deleted-databases listing) or may be gone immediately and irrecoverably when `hardDelete=true` is used.

## Who can call it and at what scope

The effect is scoped to the single database and workspace named in the path. The caller must have *write* permissions for the SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Soft deletion may not be available for the tenant, may not be supported for this item type, or may be disabled by a tenant administrator, in which case the corresponding error code (`FeatureNotAvailable`, `UnsupportedItemType`, or `TenantSwitchDisabled`) is returned instead of a soft delete. The item or its parent item may also need to be in a valid state for soft deletion (`InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`). `ItemNotFound` is returned if the database doesn't exist, and `InsufficientWorkspaceRole` if the caller lacks the required role. A 429 response includes a `Retry-After` header.
