---
plane: Fabric
spotultra_id: "623"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

## Spec source

`tools/sources/authoring/sql/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "623"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-audit-settings.json` (spec record)

"Gets the auditing settings on the specified SQL database." (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["get"].summary`)
Permissions: "The caller must have reader or higher item permission." (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["get"].description`)
Other status codes: `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["get"].responses.default.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/configure-sql-audit-logs.md

This Microsoft-published reference page names the governed resource "SQL database" throughout its title, service label, description, and delegated-scope family (`SQLDatabase.*`) — not "warehouse" or `Warehouse.*`. This confirms the operation governs SQL database audit settings. Warehouse audit settings are a distinct, separately documented resource at `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/settings/sqlAudit` (see Microsoft's "Configure SQL Audit Logs in Fabric Data Warehouse," https://learn.microsoft.com/en-us/fabric/data-warehouse/configure-sql-audit-logs), which is not this operation's path and is outside this inventory.

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/sql-audit-settings/get-sql-audit-settings

Service: SQLDatabase. API Version: v1.
Required Delegated Scopes: `SQLDatabase.Read.All` or `SQLDatabase.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit`.
URI parameters: `sqlDatabaseId` (path, required, uuid) — the ID of the SQL database; `workspaceId` (path, required, uuid) — the ID of the workspace.
Response 200 OK returns a `SqlDatabaseAuditSettings` object: `state` (Enabled/Disabled), `storageEndpoint` (the OneLake location where audit logs are stored, e.g. `https://onelake.blob.fabric.microsoft.com/{workspaceId}/{sqlDatabaseId}/Audit/`), `retentionDays` (0 indicates indefinite retention), `auditActionsAndGroups` (string array, default `["BATCH_COMPLETED_GROUP","FAILED_DATABASE_AUTHENTICATION_GROUP","SUCCESSFUL_DATABASE_AUTHENTICATION_GROUP"]`), `predicateExpression` (a T-SQL predicate expression used to filter which events are captured, e.g. excluding SELECT statements).
429 Too Many Requests returns a `Retry-After` header.
