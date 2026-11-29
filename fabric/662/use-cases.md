---
plane: Fabric
spotultra_id: "662"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: warehouse/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

## 1. Turning on auditing for a new warehouse

A security team is rolling out SQL auditing across warehouses that were created before the auditing policy existed. Updating the audit settings with `state` set to `Enabled` turns auditing on for the warehouse going forward.

## 2. Extending retention for a compliance requirement

A compliance officer learns that audit records must now be kept for a full year instead of the current 30 days. Updating the warehouse's audit settings with a longer `retentionDays` value extends how long its audit records are retained.

## 3. Disabling auditing on a decommissioned warehouse

A warehouse is being retired and its audit logging is no longer needed, adding unnecessary storage cost. Updating the audit settings with `state` set to `Disabled` turns off SQL auditing for that warehouse.
