---
plane: Fabric
spotultra_id: "631"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: sql/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

## Commonly confused with

### Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

This sibling reads the full audit settings (including action groups) of a SQL database item, not a SQL endpoint, and performs no write.

Choose Fabric 623 when: the target item is a SQL database and the goal is only to read its configuration.
Choose this operation when: the target item is a SQL endpoint and the goal is to set which action groups it captures.

### Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling updates a SQL database's full audit settings object, including `auditActionsAndGroups`, `state`, `retentionDays`, and `predicateExpression`, in a single PATCH — a different resource type (SQL database, not SQL endpoint) and a broader operation than this dedicated action-groups-only endpoint.

Choose Fabric 624 when: the target item is a SQL database, or when state/retention/predicate expression need to change alongside action groups.
Choose this operation when: the target item is a SQL endpoint and only its action groups need to change.

### Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

This sibling reads the full current audit settings (state, retention, action groups) of a SQL endpoint; it performs no write.

Choose Fabric 629 when: the goal is to see the SQL endpoint's current audit configuration, including its action groups, before deciding whether to change anything.
Choose this operation when: the goal is to directly set the SQL endpoint's action groups without first reading the current configuration.

### Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling updates a SQL endpoint's `state` and `retentionDays`, but its request body does not accept an action-groups list — that is exactly what this dedicated endpoint is for.

Choose Fabric 630 when: the enabled/disabled state or retention period of the SQL endpoint needs to change.
Choose this operation when: only the list of tracked audit action groups needs to change on the SQL endpoint.
