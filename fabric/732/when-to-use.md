---
plane: Fabric
spotultra_id: "732"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: connections/admin-connections/delete-role-assignment
method: DELETE
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 732 — Connections_DeleteConnectionRoleAssignment

## Use this when

- I'm a Fabric administrator and need to revoke a principal's access to a connection I have no role on.
- A departed user or retired service principal still holds a role on a connection.
- An access review found a principal that should not use a connection.
- I want to remove access without deleting the connection itself.
