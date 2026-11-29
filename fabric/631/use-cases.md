---
plane: Fabric
spotultra_id: "631"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: sql/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

## 1. Adding authentication-failure tracking after a security concern

A security team wants a SQL endpoint to start capturing failed authentication attempts after noticing suspicious login activity elsewhere in the tenant. Calling this operation with an action-group list that includes the failed-authentication group applies the change immediately.

## 2. Standardizing captured event categories across endpoints

A platform team is rolling out a consistent audit baseline and wants every SQL endpoint in a workspace to capture the same set of action groups. They call this operation for each endpoint with the standard list of group names.

## 3. Trimming noisy event categories to reduce audit volume

An administrator finds that a SQL endpoint's audit logs are dominated by a high-volume action group that isn't useful for their reviews. They call this operation with a narrower list that excludes that group, cutting down on log volume going forward.
