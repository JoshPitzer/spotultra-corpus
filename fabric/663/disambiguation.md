---
plane: Fabric
spotultra_id: "663"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: warehouse/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

## Commonly confused with

### Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

Reads the overall audit settings rather than setting the specific actions and groups audited.

Choose Fabric 661 when: you want to see which actions and groups, along with the overall state and retention, are currently configured, without changing anything.
Choose this operation when: you want to change the specific list of actions and groups that get audited.

### Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

Updates the general audit settings, such as enabling or disabling auditing or changing retention, rather than setting the specific actions and groups tracked.

Choose Fabric 662 when: you want to turn auditing on or off, or change how long audit records are retained.
Choose this operation when: you want to change which specific actions and groups are captured once auditing is enabled.
