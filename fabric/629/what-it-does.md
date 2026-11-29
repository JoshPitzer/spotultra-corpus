---
plane: Fabric
spotultra_id: "629"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

## Operation

GET `/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads the current SQL auditing configuration for one specific Fabric SQL endpoint item. The caller supplies the workspace ID and the SQL endpoint's own item ID, and the service returns the audit policy currently in force for that endpoint — whether auditing is on, how long logs are kept, and which categories of database events are being captured.

This is a read of the SQL endpoint's own audit configuration, not of the audit logs themselves, and it changes nothing.

## What it returns or changes

The response is a single settings object for the targeted SQL endpoint, containing: `state` (`Enabled` or `Disabled`), `retentionDays` (0 means indefinite retention), and `auditActionsAndGroups` (the list of audit action groups being captured, such as successful/failed authentication events and completed batches). Nothing is changed by calling this operation.

## Who can call it and at what scope

The result is scoped to the single SQL endpoint identified by `itemId` within the given workspace — it does not report on other items or the workspace as a whole. The caller must hold reader or higher item permission on that SQL endpoint. The required delegated scopes are `SQLEndpoint.Read.All`, `SQLEndpoint.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `ItemNotFound` is returned when the requested SQL endpoint cannot be found. No preview/beta flag is stated. The response is a single object, not a paginated list.
