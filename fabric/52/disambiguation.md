---
plane: Fabric
spotultra_id: "52"
operation_id: Domains_RoleAssignmentsBulkAssign
capability: user-access/domain-role-assignments/bulk-assign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkAssign
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 52 — Domains_RoleAssignmentsBulkAssign

## Commonly confused with

### Fabric 51 — Domains_ListRoleAssignments

This lists existing role assignments on this domain rather than assigning new ones.

Choose Fabric 51 when: the goal is only to see who currently holds a role on the domain.
Choose this operation when: the goal is to assign new admins or contributors to the domain.

### Fabric 53 — Domains_RoleAssignmentsBulkUnassign

This removes admins or contributors from this domain rather than assigning them.

Choose Fabric 53 when: the goal is to remove principals from a domain role.
Choose this operation when: the goal is to add principals to a domain role.

### Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

This propagates this domain's existing assignments to its subdomains rather than assigning new admins/contributors to this domain itself.

Choose Fabric 54 when: the goal is to push this domain's already-assigned roles down onto its subdomains.
Choose this operation when: the goal is to assign new admins or contributors directly to this domain.
