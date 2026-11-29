---
plane: Fabric
spotultra_id: "622"
operation_id: Items_RevalidateCMK
capability: sql/sql-database/revalidate-cmk
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 622 — Items_RevalidateCMK

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "622"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Permissions: the caller must have *read and write* permissions for the SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK"]["post"].description`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/revalidate-cmk

Revalidate Customer‑Managed Key (CMK) of the specified SQL database. This API supports long running operations (LRO).
Revalidating the CMK checks that the currently configured Azure Key Vault (AKV) key is still accessible, valid, and authorized for encryption operations.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK`.
Responses: 200 OK if completed immediately; 202 Accepted if revalidation is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers.
Common error code: `ItemNotFound`. For more error codes the documentation refers to the SQL encryption-protectors revalidate API reference. A 429 response returns a `Retry-After` header.
