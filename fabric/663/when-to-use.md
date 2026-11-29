---
plane: Fabric
spotultra_id: "663"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: warehouse/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

## Use this when

- You want to start tracking failed login attempts on a warehouse by adding that action group to what's audited.
- You need to narrow down which database activities are logged so the audit trail focuses on the actions that actually matter to you.
- You want to add tracking for permission changes on a warehouse's objects so any access-control change is captured.
- You want to stop logging a category of activity you no longer need by replacing the tracked list without it.
- Your security policy specifies an exact set of audit action groups, and you want the warehouse's tracked list to match that set exactly.
- You want to expand audit coverage on a warehouse to include batch completions alongside the authentication events already being tracked.
