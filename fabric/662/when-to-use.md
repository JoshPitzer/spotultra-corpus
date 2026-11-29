---
plane: Fabric
spotultra_id: "662"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: warehouse/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

## Use this when

- You want to turn on SQL auditing for a warehouse that doesn't currently have it enabled.
- You need to disable SQL auditing on a warehouse, for example to reduce logging overhead.
- You want to extend how long audit records are kept for a warehouse to meet a longer compliance retention requirement.
- You want to shorten the audit retention period for a warehouse to reduce how much historical audit data is stored.
- You want the warehouse to keep audit records indefinitely rather than expiring them after a fixed number of days.
- As part of rolling out a security policy, you want to enable auditing with a specific retention period across a warehouse.
