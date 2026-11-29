---
plane: Fabric
spotultra_id: "624"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

## Spec source

`tools/sources/authoring/sql/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "624"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-audit-settings.json` (spec record)

"Updates the auditing settings on the specified SQL database." (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["patch"].summary`)
Permissions: "The caller must have *read and write* permissions for the SQL database." (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["patch"].description`)
Other status codes: `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["patch"].responses.default.description`)
This Microsoft-published reference page names the governed resource "SQL database" throughout, and its permission/scope statement ("read and write permissions for the SQL database" (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"]["patch"].description`); `SQLDatabase.ReadWrite.All` or `Item.ReadWrite.All`) is specific to the SQL database resource — not "warehouse," and not the "audit item permission" (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["patch"].description`) / `Item.Audit.All` phrasing used by the sibling SQL-endpoint update operation. This is the authoritative, resource-specific permission statement used in what-it-does.md, in place of the raw spec description text for this operation, which repeats an "audit item permission" (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["patch"].description`) / `Item.Audit.All` phrase that Microsoft's own current SQL-database-specific reference does not use for this path.

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/sql-audit-settings/update-sql-audit-settings

Service: SQLDatabase. API Version: v1.
Required Delegated Scopes: `SQLDatabase.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit`.
URI parameters: `sqlDatabaseId` (path, required, uuid); `workspaceId` (path, required, uuid).
Request body `SqlDatabaseAuditSettingsUpdate`: `state` (Enabled/Disabled), `retentionDays` (integer; if omitted the first time auditing is enabled, defaults to 0/indefinite), `auditActionsAndGroups` (string array; if omitted the first time auditing is enabled, default action groups are applied), `predicateExpression` (string filter; if omitted the first time auditing is enabled, no filter is applied by default). For all subsequent enable/disable calls, previously set values are preserved unless explicitly overridden.
Response 200 OK returns the resulting `SqlDatabaseAuditSettings` object (same shape as the get operation: `state`, `storageEndpoint`, `retentionDays`, `auditActionsAndGroups`, `predicateExpression`).
429 Too Many Requests returns a `Retry-After` header.
