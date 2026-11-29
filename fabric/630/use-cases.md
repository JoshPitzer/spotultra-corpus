---
plane: Fabric
spotultra_id: "630"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

## 1. Enabling auditing on a SQL endpoint for a new project

A workspace owner sets up a new lakehouse whose SQL endpoint will be queried by external partners and wants an audit trail from day one. Calling this operation with `state` set to `Enabled` turns on auditing for that endpoint.

## 2. Shortening retention to control storage costs

A platform team decides SQL endpoint audit logs only need to be kept for 30 days instead of indefinitely. They call this operation with an updated `retentionDays` value to bring the endpoint's retention policy in line with the new standard.

## 3. Disabling auditing on a decommissioned endpoint

A SQL endpoint tied to a retired lakehouse no longer needs to be audited. Someone with *audit* item permission calls this operation with `state` set to `Disabled` to stop further audit logging for that item.
