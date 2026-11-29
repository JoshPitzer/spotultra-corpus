---
plane: Fabric
spotultra_id: "620"
operation_id: Items_UpdateSQLDatabase
capability: sql/sql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 620 — Items_UpdateSQLDatabase

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "620"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Updates the properties of the specified SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["patch"].description`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/update-sql-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}`.
Request body: the `UpdateSQLDatabaseRequest` object has a single field, `description` (maximum length 256 characters) — the only property this operation can change.
Response: 200 OK with the updated `SQLDatabase` object.
Common error codes: `ItemNotFound`, `InvalidRequest` — invalid update request. A 429 response returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
