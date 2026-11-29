---
plane: Fabric
spotultra_id: "629"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

## 1. Confirming auditing is active before a security review

A security engineer needs to demonstrate that a particular Fabric SQL endpoint has auditing enabled, with a retention period that meets policy. Calling this operation returns the endpoint's current `state` and `retentionDays`.

## 2. Verifying event coverage after a policy rollout

A platform administrator recently pushed a standard set of audit action groups to SQL endpoints across the tenant and wants to confirm one particular endpoint picked up the change. This operation's `auditActionsAndGroups` field shows exactly which categories are being captured.

## 3. Spot-checking a flagged endpoint during an incident review

During an incident review, an analyst needs to know whether auditing was even enabled on a specific SQL endpoint at the time of the event, before deciding whether audit logs exist to investigate. This operation's `state` field answers that directly.
