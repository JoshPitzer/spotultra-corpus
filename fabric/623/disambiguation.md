---
plane: Fabric
spotultra_id: "623"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

## Commonly confused with

### Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling changes the SQL database's audit settings rather than reading them; it targets the identical `sqlDatabases` path with PATCH.

Choose Fabric 624 when: the goal is to turn auditing on/off, change retention days, or set the predicate expression for this SQL database.
Choose this operation when: the goal is only to see the SQL database's current audit configuration, without changing anything.

### Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

This sibling reads audit settings for a SQL endpoint item (path `sqlEndpoints/{itemId}`), a different Fabric item type than a SQL database, using `SQLEndpoint.*` delegated scopes rather than `SQLDatabase.*`. Its response also omits the `predicateExpression` and `storageEndpoint` fields that this SQL database operation returns.

Choose Fabric 629 when: the target item is a SQL endpoint, not a SQL database.
Choose this operation when: the target item is a SQL database, identified by `sqlDatabaseId`.

### Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling writes audit settings for a SQL endpoint item, not a SQL database, and is a write rather than a read.

Choose Fabric 630 when: the goal is to change audit settings on a SQL endpoint.
Choose this operation when: the goal is to read (not change) audit settings on a SQL database.

### Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

This sibling sets only the audit actions-and-groups list for a SQL endpoint item, via a dedicated POST path that exists only for SQL endpoints in this inventory (no equivalent action-and-groups-only endpoint exists for SQL databases here).

Choose Fabric 631 when: the goal is to replace just the list of tracked audit action groups on a SQL endpoint.
Choose this operation when: the goal is to read the full current audit configuration of a SQL database, including its action groups.
