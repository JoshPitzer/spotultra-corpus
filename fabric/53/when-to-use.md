---
plane: Fabric
spotultra_id: "53"
operation_id: Domains_RoleAssignmentsBulkUnassign
capability: user-access/domain-role-assignments/bulk-unassign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkUnassign
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 53 — Domains_RoleAssignmentsBulkUnassign

## Use this when

- You're a Fabric administrator and need to remove Admin or Contributor rights on a domain from several users, groups, or service principals at once rather than one at a time.
- You're offboarding one or more employees and need to strip their Admin or Contributor role from a domain as part of the process.
- You need to remove a security group's Contributor rights on a domain because that group is no longer responsible for it.
- You're revoking a service principal's or managed identity's role on a domain after decommissioning an automation that used it.
- You're removing tenant-wide contributor access (an EntireTenant principal) from a domain in one call.
- You're cleaning up a domain's role assignments in bulk to match a smaller, corrected set of admins or contributors.
