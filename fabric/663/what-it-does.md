---
plane: Fabric
spotultra_id: "663"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: warehouse/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

## Operation

POST `/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the specific list of SQL audit actions and groups tracked for a Fabric warehouse. It replaces the warehouse's current list of audited action groups with the list supplied in the request — for example, `SUCCESSFUL_DATABASE_AUTHENTICATION_GROUP`, `FAILED_DATABASE_AUTHENTICATION_GROUP`, or `BATCH_COMPLETED_GROUP`. It does not turn auditing on or off, and it does not change the retention period; it only controls which categories of database activity get logged once auditing is enabled.

## What it returns or changes

This is a write operation. It changes the `auditActionsAndGroups` list in the warehouse's SQL audit configuration to the list of action group names supplied in the request body. It does not change the audit `state` (enabled/disabled) or the `retentionDays` setting. The 200 response returns the resulting audit settings, including state, retentionDays and auditActionsAndGroups.

## Who can call it and at what scope

The change is scoped to the single warehouse identified by the workspace ID and item ID in the request — it is not a tenant-wide setting. The caller must hold *audit* item permission on that warehouse, and the call requires the `Item.Audit.All` delegated scope. Both interactive users and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 with a `Retry-After` header. The request fails with `ItemNotFound` if the specified warehouse does not exist or is not accessible to the caller. No pagination or preview/beta restrictions are stated.
