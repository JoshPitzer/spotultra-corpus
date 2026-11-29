---
plane: Fabric
spotultra_id: "624"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

## Use this when

- You need to turn on SQL auditing for a specific Fabric SQL database that doesn't have it enabled yet.
- You need to turn off auditing on a SQL database that no longer requires it.
- You want to change how many days a SQL database's audit logs are retained.
- You need to change which categories of database events (logins, completed batches, and so on) are captured for a SQL database.
- You want to apply or change a predicate expression that filters which events get logged for a SQL database, such as excluding routine SELECT statements.
- You have read and write permissions on the SQL database and need to bring its audit configuration in line with a security policy.
