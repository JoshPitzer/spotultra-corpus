---
plane: Fabric
spotultra_id: "630"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

## Use this when

- You need to turn on SQL auditing for a specific Fabric SQL endpoint that doesn't have it enabled yet.
- You need to turn off auditing on a SQL endpoint that no longer requires it.
- You want to change how many days a SQL endpoint's audit logs are retained.
- You hold *audit* item permission on the SQL endpoint and need to bring its enabled/disabled state or retention period in line with policy.
- You're rolling out a standard audit retention period across SQL endpoints and need to set it on this one.
