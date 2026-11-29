---
plane: Fabric
spotultra_id: "663"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: warehouse/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

## 1. Tracking failed logins for security monitoring

A security team wants to detect brute-force login attempts against a warehouse. Setting the audit actions and groups to include `FAILED_DATABASE_AUTHENTICATION_GROUP` makes the warehouse start logging every failed authentication attempt.

## 2. Capturing permission changes for access review

An administrator needs an audit trail whenever object permissions on a warehouse are changed. Setting the audit actions and groups to include a permission-change group ensures those events are recorded going forward.

## 3. Aligning audit coverage with a security policy

A compliance policy specifies an exact set of database events that must be audited, such as successful authentications and completed batches. Setting the audit actions and groups to that exact list brings the warehouse's audit coverage in line with the policy.
