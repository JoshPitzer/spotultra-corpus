---
plane: Fabric
spotultra_id: "23"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: user-access/connection-role-assignments/delete
method: DELETE
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 23 — Connections_DeleteConnectionRoleAssignment

## Commonly confused with

### Fabric 21 — Connections_ListConnectionRoleAssignments

Reads all role assignments on the connection, rather than removing one.

Choose Fabric 21 when: the need is to see who currently has access, not to remove anyone.
Choose this operation when: a specific assignment needs to be removed.

### Fabric 22 — Connections_AddConnectionRoleAssignment

Creates a new role assignment for a principal, rather than removing one that already exists.

Choose Fabric 22 when: a principal needs to be granted access it doesn't currently have.
Choose this operation when: a principal's existing access needs to be revoked.

### Fabric 24 — Connections_GetConnectionRoleAssignment

Reads the assignment's properties, rather than removing it.

Choose Fabric 24 when: only the assignment's current details need to be confirmed, with no removal intended.
Choose this operation when: the assignment itself needs to be removed.

### Fabric 25 — Connections_UpdateConnectionRoleAssignment

Changes the role held by an assignment, rather than removing the assignment entirely.

Choose Fabric 25 when: the principal should keep access to the connection, just at a different role.
Choose this operation when: the principal's access to the connection should be revoked completely.
