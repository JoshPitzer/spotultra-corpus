---
plane: Fabric
spotultra_id: "623"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

## Operation

GET `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads the current SQL auditing configuration for one specific Fabric SQL database item. The caller supplies the workspace ID and the SQL database's own item ID, and the service returns the audit policy currently in force for that database — whether auditing is on, how long logs are kept, which categories of database events are being captured, and where the resulting log files are written.

This is a read of the SQL database's own audit configuration, not of the audit logs themselves. It does not enable or change anything; it reports the settings as they currently stand for that one database.

## What it returns or changes

The response is a single settings object for the targeted SQL database, containing: `state` (`Enabled` or `Disabled`), `retentionDays` (0 means indefinite retention), `auditActionsAndGroups` (the list of audit action groups being captured, such as successful/failed authentication events and completed batches), `predicateExpression` (an optional T-SQL filter expression that narrows which events are logged, for example excluding SELECT statements), and `storageEndpoint` (the OneLake location where the database's audit logs are stored). Nothing is changed by calling this operation.

## Who can call it and at what scope

The result is scoped to the single SQL database identified by `sqlDatabaseId` within the given workspace — it does not report on other databases, other item types, or the workspace as a whole. The caller must hold reader or higher item permission on that SQL database. The required delegated scopes are `SQLDatabase.Read.All`, `SQLDatabase.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. The documented error condition `ItemNotFound` is returned when the requested SQL database cannot be found. No preview/beta flag is stated. The response is a single object, not a paginated list.
