---
plane: Fabric
spotultra_id: "629"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

## Commonly confused with

### Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

This sibling reads audit settings for a SQL database item (path `sqlDatabases/{sqlDatabaseId}`), a different Fabric item type than a SQL endpoint, using `SQLDatabase.*` delegated scopes rather than `SQLEndpoint.*`. Its response also includes `predicateExpression` and `storageEndpoint` fields that this SQL endpoint operation's response does not have.

Choose Fabric 623 when: the target item is a SQL database, not a SQL endpoint.
Choose this operation when: the target item is a SQL endpoint, identified by `itemId`.

### Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling writes (rather than reads) audit settings, and does so for a SQL database item, not a SQL endpoint.

Choose Fabric 624 when: the goal is to change audit settings on a SQL database.
Choose this operation when: the goal is to read (not change) audit settings on a SQL endpoint.

### Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

This sibling changes the SQL endpoint's audit settings rather than reading them; it targets the identical `sqlEndpoints` path with PATCH.

Choose Fabric 630 when: the goal is to turn auditing on/off or change retention days for this SQL endpoint.
Choose this operation when: the goal is only to see the SQL endpoint's current audit configuration.

### Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

This sibling only replaces the audit actions-and-groups list for a SQL endpoint via a dedicated POST path; it does not report the full settings object (state, retention) that this operation returns.

Choose Fabric 631 when: the goal is only to set which action groups a SQL endpoint captures, without needing to read the current full configuration first.
Choose this operation when: the goal is to see the SQL endpoint's complete current audit configuration, including state and retention, not just to set action groups.
