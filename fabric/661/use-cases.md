---
plane: Fabric
spotultra_id: "661"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: warehouse/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

## 1. Confirming auditing is enabled before an audit

A compliance reviewer needs to confirm SQL auditing is active on a warehouse ahead of a scheduled audit. Reading the warehouse's SQL audit settings shows whether the `state` is `Enabled`, giving the reviewer the confirmation they need without touching the configuration.

## 2. Checking retention before relying on historical logs

A security analyst wants to know if audit logs going back 90 days will still exist. Reading the current audit settings returns the `retentionDays` value, telling the analyst exactly how long records are kept for that warehouse.

## 3. Reviewing which actions are tracked

An administrator wants to know which specific database actions are currently being logged on a warehouse before deciding whether to expand coverage. Reading the current settings returns the `auditActionsAndGroups` list, showing exactly what is tracked today.
