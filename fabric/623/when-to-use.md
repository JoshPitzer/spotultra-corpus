---
plane: Fabric
spotultra_id: "623"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

## Use this when

- You need to confirm whether SQL auditing is currently turned on for a specific Fabric SQL database.
- You're preparing for a compliance or security review and need to show the retention period configured on a SQL database's audit logs.
- You want to see which categories of database events (successful logins, failed logins, completed batches, and so on) are currently being captured for a SQL database.
- You need to find the OneLake storage location where a SQL database's audit logs are being written before querying them.
- You're checking whether a predicate expression filter is applied to a SQL database's audit logs, and what that filter excludes.
- You're building a governance or reporting tool that inventories the current audit posture of SQL databases across workspaces.
