---
plane: Fabric
spotultra_id: "52"
operation_id: Domains_RoleAssignmentsBulkAssign
capability: user-access/domain-role-assignments/bulk-assign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkAssign
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 52 — Domains_RoleAssignmentsBulkAssign

## Use this when

- You're a Fabric administrator and need to grant Admin or Contributor rights on a domain to several users, groups, or service principals at once rather than one at a time.
- You're standing up a new domain and need to assign its initial set of administrators or contributors in a single request.
- You need to add a security group as a domain contributor so its members gain contribution rights without assigning each member individually.
- You're onboarding a service principal or managed identity that needs Admin or Contributor rights on a domain to automate governance tasks.
- You need to grant tenant-wide contributor access (an EntireTenant principal) to a domain in one call.
- You're reorganizing domain ownership and need to assign a new batch of admins or contributors to replace or extend the current set.
