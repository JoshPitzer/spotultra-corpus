---
plane: Fabric
spotultra_id: "631"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: sql/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

## Use this when

- You need to change which categories of database events a SQL endpoint's auditing captures, without touching whether auditing is on or its retention period.
- You want to add authentication-failure tracking to a SQL endpoint's audit configuration after a security concern.
- You're standardizing the set of audit action groups captured across SQL endpoints in a workspace to match a security baseline.
- You hold *audit* item permission on the SQL endpoint and only need to replace its tracked event categories.
- You're removing action groups that generate excessive audit volume from a SQL endpoint's configuration, replacing the list with a leaner set.
