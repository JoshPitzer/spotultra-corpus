---
plane: Fabric
spotultra_id: "526"
operation_id: OneLakeSettings_ModifyImmutabilityPolicy
capability: onelake/settings/modify-immutability-policy
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

## 1. Meeting a compliance requirement for tamper-proof audit logs

A compliance team requires that diagnostic logs collected in a central workspace remain unaltered for at least 30 days for audit purposes. An admin calls this operation with `scope: "DiagnosticLogs"` and `retentionDays: 30` to lock the logs against modification for that period.

## 2. Extending an existing retention lock

A workspace already has a diagnostic-log immutability policy set at 7 days, but a new regulatory requirement calls for 90 days of tamper-proof retention. An admin calls this operation with `scope: "DiagnosticLogs"` and `retentionDays: 90` to extend the lock period.

## 3. Discovering that retention cannot be shortened

An admin mistakenly attempts to reduce a workspace's diagnostic-log retention lock from 30 days to 3 days by calling this operation with `retentionDays: 3`. The call fails with a `RetentionDaysReductionNotAllowed` error, confirming that an existing immutability commitment cannot be walked back to a shorter period.
