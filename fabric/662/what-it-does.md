---
plane: Fabric
spotultra_id: "662"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: warehouse/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

## Operation

PATCH `/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the SQL audit settings for a Fabric warehouse. It is used to turn SQL auditing on or off for the warehouse, and to change how long the resulting audit records are retained. It does not touch the specific list of audited action groups — that is set separately.

The request body supplies the new desired `state` (`Enabled` or `Disabled`) and/or the new `retentionDays` value; the service applies these to the warehouse's audit configuration and returns the resulting settings.

## What it returns or changes

This is a write operation. It changes the warehouse's SQL audit configuration: whether auditing is enabled, and how many days audit records are retained (0 meaning indefinite retention). On success it returns the updated `SqlAuditSettings` object, which reflects the new `state`, the new `retentionDays`, and the warehouse's current `auditActionsAndGroups` list. Turning `state` to `Enabled` activates SQL auditing on the warehouse; setting it to `Disabled` turns it off. Changing `retentionDays` changes how long future and existing audit records are kept.

## Who can call it and at what scope

The change is scoped to the single warehouse identified by the workspace ID and item ID in the request — it is not a tenant-wide setting. The caller must hold *audit* item permission on that warehouse, and the call requires the `Item.Audit.All` delegated scope. Both interactive users and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 with a `Retry-After` header. The request fails with `ItemNotFound` if the specified warehouse does not exist or is not accessible to the caller. No pagination or preview/beta restrictions are stated.
