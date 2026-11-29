---
plane: Fabric
spotultra_id: "624"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 624 — SQLAuditSettings_UpdateSQLAuditSettings

## Operation

PATCH `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the SQL auditing configuration of one specific Fabric SQL database item. The caller identifies the workspace and the SQL database by ID, and submits any combination of the auditing properties to change: whether auditing is enabled, how many days audit logs are retained, which action groups are captured, and an optional predicate expression that filters which events get logged.

Turning auditing on for the first time (setting `state` to `Enabled` without other properties) applies default values for the properties not supplied. On every later enable/disable call, any properties already set are preserved unless the request explicitly overrides them — this is not a full-replace operation, it is an update of the fields provided.

## What it returns or changes

On success it changes the audit configuration of the targeted SQL database and returns the resulting settings object: `state`, `retentionDays`, `auditActionsAndGroups`, `predicateExpression`, and `storageEndpoint`. Notable optional request fields: `state` toggles auditing on or off; `retentionDays` controls how long logs are kept (0 means indefinite); `auditActionsAndGroups` selects which categories of database events are captured; `predicateExpression` narrows which events are logged with a T-SQL filter (for example, excluding SELECT statements).

## Who can call it and at what scope

The change is scoped to the single SQL database identified by `sqlDatabaseId` within the given workspace — it does not affect any other database or item. The caller must have read and write permissions for that SQL database. The required delegated scopes are `SQLDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `ItemNotFound` is returned when the requested SQL database cannot be found. No preview/beta flag is stated.
