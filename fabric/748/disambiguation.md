---
plane: Fabric
spotultra_id: "748"
operation_id: Connections_GetConnectionRoleAssignment
capability: connections/admin-connections/get-role-assignment
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 748 — Connections_GetConnectionRoleAssignment

## Commonly confused with

### Fabric 24 — Connections_GetConnectionRoleAssignment

The non-admin get requires a role on the connection or admin on its gateway; the admin get works for any connection with Tenant scopes.

Choose Fabric 24 when: you have your own role on the connection and are not acting as tenant administrator.

### Fabric 747 — Connections_ListConnectionRoleAssignments

The admin list returns all assignments on the connection rather than one known assignment.

Choose Fabric 747 when: you don't know the assignment ID or need every principal on the connection.

### Fabric 793 — Connections_UpdateConnectionRoleAssignment

The admin update changes the assignment's role instead of reading it.

Choose Fabric 793 when: the role should be changed, not just checked.
