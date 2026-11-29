---
plane: Fabric
spotultra_id: "23"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: user-access/connection-role-assignments/delete
method: DELETE
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 23 — Connections_DeleteConnectionRoleAssignment

## Use this when

- I need to revoke someone's access to a connection completely, such as when they leave the team or project.
- A service principal no longer needs to use a connection, and its access should be removed outright.
- I'm cleaning up a connection's access list and want to remove a role assignment that shouldn't exist anymore.
- An access review found a principal that should no longer have any role on this connection.
- I granted access to the wrong person by mistake and need to undo it entirely.
