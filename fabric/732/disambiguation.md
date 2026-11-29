---
plane: Fabric
spotultra_id: "732"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: connections/admin-connections/delete-role-assignment
method: DELETE
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 732 — Connections_DeleteConnectionRoleAssignment

## Commonly confused with

### Fabric 23 — Connections_DeleteConnectionRoleAssignment

The non-admin delete requires a role on the connection or gateway admin rights; the admin delete works on any connection with Tenant.ReadWrite.All.

Choose Fabric 23 when: you have your own role on the connection and are not acting as tenant administrator.

### Fabric 731 — Connections_DeleteConnection

The admin connection delete removes the whole connection, not one principal's access.

Choose Fabric 731 when: the connection itself should go.

### Fabric 793 — Connections_UpdateConnectionRoleAssignment

The admin update changes an assignment's role instead of removing it.

Choose Fabric 793 when: the principal should keep access with a different role.
