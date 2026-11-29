---
plane: Fabric
spotultra_id: "24"
operation_id: Connections_GetConnectionRoleAssignment
capability: user-access/connection-role-assignments/get
method: GET
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 24 — Connections_GetConnectionRoleAssignment

## Commonly confused with

### Fabric 21 — Connections_ListConnectionRoleAssignments

Returns every role assignment on the connection, rather than one specific assignment already identified by ID.

Choose Fabric 21 when: the assignment ID is not yet known, or the full set of assignments on the connection is needed.
Choose this operation when: the exact assignment ID is already known and only that one record is needed.

### Fabric 22 — Connections_AddConnectionRoleAssignment

Creates a new role assignment for a principal, rather than reading an assignment that already exists.

Choose Fabric 22 when: the principal has no role on the connection yet and one needs to be granted.
Choose this operation when: the assignment already exists and its current details are needed.

### Fabric 25 — Connections_UpdateConnectionRoleAssignment

Changes the role held by an existing assignment, rather than just reading its current properties.

Choose Fabric 25 when: an existing assignment's role needs to change.
Choose this operation when: only the current state of the assignment needs to be confirmed, with no change intended.

### Fabric 23 — Connections_DeleteConnectionRoleAssignment

Removes the role assignment from the connection, rather than reading its properties.

Choose Fabric 23 when: the assignment needs to be revoked entirely.
Choose this operation when: the assignment should stay in place and only its details need to be read.
