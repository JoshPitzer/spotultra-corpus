---
plane: Fabric
spotultra_id: "624"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

## 1. Turning on auditing for a newly created database

A database owner just provisioned a Fabric SQL database that will hold sensitive data and needs auditing switched on immediately. Calling this operation with `state` set to `Enabled` activates auditing, applying default action groups and indefinite retention if none are specified.

## 2. Extending the retention period ahead of a compliance deadline

A compliance team learns that audit logs must be kept for a full year rather than the current default. They call this operation with an updated `retentionDays` value so future audit data on the SQL database is retained for the required period.

## 3. Narrowing which events are logged to control storage growth

A database administrator notices audit logs are filling up with routine SELECT queries and wants to exclude them. They submit a `predicateExpression` that filters out SELECT statements, reducing noise while keeping the events that matter for security review.
