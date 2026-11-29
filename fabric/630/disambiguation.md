---
plane: Fabric
spotultra_id: "630"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

## Commonly confused with

### Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

This sibling reads (not writes) audit settings, and does so for a SQL database item, not a SQL endpoint.

Choose Fabric 623 when: the target item is a SQL database and only a read is needed.
Choose this operation when: the target item is a SQL endpoint and a write is needed.

### Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling updates audit settings on a SQL database item rather than a SQL endpoint, its permission model requires read/write permission on the database plus `SQLDatabase.ReadWrite.All` or `Item.ReadWrite.All` rather than *audit* permission and `Item.Audit.All`, and it additionally accepts `auditActionsAndGroups` and `predicateExpression` fields that this SQL endpoint operation does not.

Choose Fabric 624 when: the target item is a SQL database.
Choose this operation when: the target item is a SQL endpoint.

### Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

This sibling only reads the SQL endpoint's current audit settings; it makes no change and targets the same `sqlEndpoints` path with GET.

Choose Fabric 629 when: the goal is only to see the SQL endpoint's current audit configuration.
Choose this operation when: the goal is to change the SQL endpoint's audit state or retention.

### Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

This sibling changes only the list of audit action groups captured for a SQL endpoint, via a separate dedicated POST path; it does not change `state` or `retentionDays`, which this operation controls.

Choose Fabric 631 when: only the list of tracked audit action groups needs to change on this SQL endpoint.
Choose this operation when: the enabled/disabled state or the retention period needs to change on this SQL endpoint.
