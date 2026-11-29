---
plane: Fabric
spotultra_id: "51"
operation_id: Domains_ListRoleAssignments
capability: user-access/domain-role-assignments/list
method: GET
path: /v1/admin/domains/{domainId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 51 — Domains_ListRoleAssignments

## Commonly confused with

### Fabric 52 — Domains_RoleAssignmentsBulkAssign

This assigns admins or contributors to this domain rather than listing existing assignments.

Choose Fabric 52 when: the goal is to add new admins or contributors to the domain.
Choose this operation when: the goal is only to view the domain's current role assignments, not to change them.

### Fabric 53 — Domains_RoleAssignmentsBulkUnassign

This removes admins or contributors from this domain rather than listing assignments.

Choose Fabric 53 when: the goal is to remove existing admins or contributors from the domain.
Choose this operation when: the goal is only to view the domain's current role assignments, not to change them.

### Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

This propagates this domain's role assignments down to its subdomains rather than listing this domain's own assignments.

Choose Fabric 54 when: the goal is to push this domain's existing assignments down onto its subdomains.
Choose this operation when: the goal is to see this domain's own current role assignments.
