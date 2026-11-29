---
plane: Fabric
spotultra_id: "623"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

## 1. Confirming auditing is on before a compliance review

A security engineer is preparing for an internal audit and needs to prove that a particular Fabric SQL database has auditing enabled with an adequate retention period. Calling this operation returns the database's current `state` and `retentionDays` so the engineer can document the current posture.

## 2. Checking which events are tracked on a newly provisioned database

A platform administrator just rolled out a new SQL database and wants to verify the standard audit action groups (such as failed authentication attempts and completed batches) were applied as expected. This operation's `auditActionsAndGroups` field lets them confirm the configuration matches policy.

## 3. Locating where a database's audit logs live before querying them

A data engineer wants to query a SQL database's audit history using a T-SQL function but first needs the OneLake storage path. Calling this operation returns the `storageEndpoint` field pointing to where the audit files are written.
