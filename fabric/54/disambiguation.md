---
plane: Fabric
spotultra_id: "54"
operation_id: Domains_SyncRoleAssignmentsToSubdomains
capability: user-access/domain-role-assignments/sync-to-subdomains
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

## Commonly confused with

### Fabric 51 — Domains_ListRoleAssignments

This lists this domain's own role assignments rather than propagating them to subdomains.

Choose Fabric 51 when: the goal is only to see this domain's current role assignments.
Choose this operation when: the goal is to push this domain's role assignments down onto its subdomains.

### Fabric 52 — Domains_RoleAssignmentsBulkAssign

This assigns admins or contributors to this domain itself rather than syncing existing assignments to subdomains.

Choose Fabric 52 when: the goal is to add new admins or contributors directly to this domain.
Choose this operation when: the goal is to propagate this domain's already-assigned roles onto its subdomains.

### Fabric 53 — Domains_RoleAssignmentsBulkUnassign

This removes admins or contributors from this domain itself rather than syncing existing assignments to subdomains.

Choose Fabric 53 when: the goal is to remove admins or contributors directly from this domain.
Choose this operation when: the goal is to propagate this domain's already-assigned roles onto its subdomains.
