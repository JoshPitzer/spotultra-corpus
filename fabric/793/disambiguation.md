---
plane: Fabric
spotultra_id: "793"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: connections/admin-connections/update-role-assignment
method: PATCH
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 793 — Connections_UpdateConnectionRoleAssignment

## Commonly confused with

### Fabric 25 — Connections_UpdateConnectionRoleAssignment

The non-admin update needs a role on the connection or gateway admin rights and can set `User`, `UserWithReshare` or `Owner`; the admin update works on any connection but accepts only `Owner`.

Choose Fabric 25 when: you have your own role on the connection or need to set a role other than `Owner`.

### Fabric 809 — Connections_AddConnectionRoleAssignment

The admin add creates a new assignment for a principal that has none on the connection.

Choose Fabric 809 when: the principal has no assignment on the connection yet.

### Fabric 732 — Connections_DeleteConnectionRoleAssignment

The admin delete removes the assignment instead of changing its role.

Choose Fabric 732 when: the principal should lose access entirely.
