---
plane: Fabric
spotultra_id: "661"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: warehouse/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

## Use this when

- You want to check whether SQL auditing is currently turned on for a warehouse.
- You need to confirm how long audit logs are being retained for a warehouse before relying on them for a compliance review.
- You want to see exactly which actions and groups are currently being audited on a warehouse without changing anything.
- You're troubleshooting missing audit records and want to verify the warehouse's current audit configuration first.
- You're documenting a warehouse's security posture and need its current audit settings as evidence.
- Before changing audit settings, you want to see the current configuration so you know what will be overwritten.
