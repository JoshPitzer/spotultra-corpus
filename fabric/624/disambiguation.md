---
plane: Fabric
spotultra_id: "624"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

## Commonly confused with

### Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

This sibling only reads the SQL database's current audit settings; it makes no change and targets the same `sqlDatabases` path with GET.

Choose Fabric 623 when: the goal is only to see the SQL database's current audit configuration.
Choose this operation when: the goal is to change the SQL database's audit state, retention, action groups, or predicate expression.

### Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

This sibling reads (not writes) audit settings for a SQL endpoint item (path `sqlEndpoints/{itemId}`), a different Fabric item type than a SQL database.

Choose Fabric 629 when: the target item is a SQL endpoint and only a read is needed.
Choose this operation when: the target item is a SQL database and a write is needed.

### Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling updates audit settings on a SQL endpoint item rather than a SQL database, and its documented permission model differs: it requires "audit" item permission and the `Item.Audit.All` scope, whereas this SQL database operation requires read/write permission on the database and `SQLDatabase.ReadWrite.All` or `Item.ReadWrite.All`. It also does not accept a `predicateExpression` field, which this operation does.

Choose Fabric 630 when: the target item is a SQL endpoint.
Choose this operation when: the target item is a SQL database, including when a predicate expression filter needs to be set.

### Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

This sibling only replaces the audit actions-and-groups list for a SQL endpoint item via a dedicated POST path, and applies only to SQL endpoints in this inventory — there is no equivalent actions-and-groups-only endpoint for SQL databases here.

Choose Fabric 631 when: only the list of tracked action groups needs to change on a SQL endpoint.
Choose this operation when: any combination of state, retention, action groups, or predicate expression needs to change on a SQL database.
