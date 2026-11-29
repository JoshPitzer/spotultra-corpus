---
plane: Fabric
spotultra_id: "53"
operation_id: Domains_RoleAssignmentsBulkUnassign
capability: user-access/domain-role-assignments/bulk-unassign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkUnassign
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 53 — Domains_RoleAssignmentsBulkUnassign

## Commonly confused with

### Fabric 51 — Domains_ListRoleAssignments

This lists existing role assignments on this domain rather than removing them.

Choose Fabric 51 when: the goal is only to see who currently holds a role on the domain.
Choose this operation when: the goal is to remove principals from a domain role.

### Fabric 52 — Domains_RoleAssignmentsBulkAssign

This assigns admins or contributors to this domain rather than removing them.

Choose Fabric 52 when: the goal is to add principals to a domain role.
Choose this operation when: the goal is to remove principals from a domain role.

### Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

This propagates this domain's existing assignments to its subdomains rather than removing assignments from this domain itself.

Choose Fabric 54 when: the goal is to push this domain's current roles down onto its subdomains.
Choose this operation when: the goal is to remove admins or contributors from this domain itself.
