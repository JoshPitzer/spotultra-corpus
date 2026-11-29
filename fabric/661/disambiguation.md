---
plane: Fabric
spotultra_id: "661"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: warehouse/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

## Commonly confused with

### Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

Changes the audit settings — enabling or disabling auditing, or changing retention — rather than just reading their current state.

Choose Fabric 662 when: you want to turn auditing on or off, or change how long audit records are retained.
Choose this operation when: you only want to see the current audit configuration without changing it.

### Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

Sets which specific actions and groups are audited rather than reading the overall audit settings.

Choose Fabric 663 when: you want to change the specific list of audited actions and groups for the warehouse.
Choose this operation when: you want to read the overall audit settings, including which actions and groups are currently tracked, without changing them.
