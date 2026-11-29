---
plane: Fabric
spotultra_id: "662"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: warehouse/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

## Commonly confused with

### Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

Reads the current audit settings rather than changing them.

Choose Fabric 661 when: you only want to see the warehouse's current audit state, retention, and tracked actions without changing anything.
Choose this operation when: you want to enable, disable, or change the retention period of auditing on the warehouse.

### Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

Sets the specific audited actions and groups, a narrower operation than this general settings update.

Choose Fabric 663 when: you want to change exactly which actions and groups are tracked, leaving the overall enabled/disabled state and retention untouched.
Choose this operation when: you want to change whether auditing is enabled or how long records are retained.
