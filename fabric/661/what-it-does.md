---
plane: Fabric
spotultra_id: "661"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: warehouse/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads the SQL audit settings currently configured on a Fabric warehouse. It returns the warehouse's audit configuration exactly as it stands — it does not change any setting and it does not perform an audit itself.

The response describes whether SQL auditing is turned on, how long audit records are retained, and which specific actions and groups are being audited for that warehouse.

## What it returns or changes

This is a read operation; it changes nothing. It returns a `SqlAuditSettings` object with three fields: `state` (`Enabled` or `Disabled`, indicating whether SQL auditing is active for the warehouse), `retentionDays` (the number of days audit records are kept, where 0 means indefinite retention), and `auditActionsAndGroups` (the list of specific audit action groups currently being tracked, for example `SUCCESSFUL_DATABASE_AUTHENTICATION_GROUP`).

## Who can call it and at what scope

The result is scoped to the single warehouse identified by the workspace ID and item ID in the request — it is not a tenant-wide view of audit settings. The caller must hold *reader* or higher item permission on that warehouse, and the call requires one of the delegated scopes `Warehouse.Read.All`, `Warehouse.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Both interactive users and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 with a `Retry-After` header. The request fails with `ItemNotFound` if the specified warehouse does not exist or is not accessible to the caller. No pagination or preview/beta restrictions are stated.
