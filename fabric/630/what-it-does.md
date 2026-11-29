---
plane: Fabric
spotultra_id: "630"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

## Operation

PATCH `/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the SQL auditing configuration of one specific Fabric SQL endpoint item. The caller identifies the workspace and the SQL endpoint by ID, and submits the auditing properties to change: whether auditing is enabled and how many days audit logs are retained.

This operation covers only the enable/disable state and retention period. It does not accept the list of audit action groups to capture — that is set through a separate, dedicated operation for SQL endpoints (`SQLAuditSettings_SetAuditActionsAndGroups`).

## What it returns or changes

On success it changes the audit configuration of the targeted SQL endpoint and returns the resulting settings object: `state`, `retentionDays`, and `auditActionsAndGroups`. Notable optional request fields: `state` toggles auditing on or off; `retentionDays` controls how long logs are kept (0 means indefinite).

## Who can call it and at what scope

The change is scoped to the single SQL endpoint identified by `itemId` within the given workspace — it does not affect any other item. The caller must have *audit* item permission on that SQL endpoint. The required delegated scope is `Item.Audit.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `ItemNotFound` is returned when the requested SQL endpoint cannot be found. No preview/beta flag is stated. This operation cannot set audit action groups directly; that requires a separate call.
