---
plane: Fabric
spotultra_id: "618"
operation_id: Items_DeleteSQLDatabase
capability: sql/sql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 618 — Items_DeleteSQLDatabase

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "618"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Deletes the specified SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["delete"].description`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/delete-sql-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}`, with an optional `hardDelete` query parameter: when `true`, the item is permanently deleted and cannot be recovered; when `false` or omitted, the item is soft-deleted if the item type supports it.
Response: 200 OK on success, with no response body.
Common error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by tenant admin), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`. A 429 response returns a `Retry-After` header.
