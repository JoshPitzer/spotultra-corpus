---
plane: Fabric
spotultra_id: "25"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: user-access/connection-role-assignments/update
method: PATCH
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 25 — Connections_UpdateConnectionRoleAssignment

## Commonly confused with

### Fabric 21 — Connections_ListConnectionRoleAssignments

Reads all role assignments on the connection, rather than modifying one.

Choose Fabric 21 when: the need is to see the current assignments, not change any of them.
Choose this operation when: an existing assignment's role needs to change.

### Fabric 22 — Connections_AddConnectionRoleAssignment

Creates a brand-new role assignment for a principal that has none, rather than changing a role a principal already holds.

Choose Fabric 22 when: the principal has no role on the connection yet.
Choose this operation when: the principal already has a role on the connection and that role needs to change.

### Fabric 24 — Connections_GetConnectionRoleAssignment

Reads the assignment's current properties, rather than changing them.

Choose Fabric 24 when: only the current role needs to be confirmed, with no change intended.
Choose this operation when: the assignment's role needs to actually be changed.

### Fabric 23 — Connections_DeleteConnectionRoleAssignment

Removes the role assignment entirely, rather than changing its role.

Choose Fabric 23 when: the principal's access to the connection should be revoked completely.
Choose this operation when: the principal should keep access to the connection, just at a different role.
