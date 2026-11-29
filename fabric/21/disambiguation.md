---
plane: Fabric
spotultra_id: "21"
operation_id: Connections_ListConnectionRoleAssignments
capability: user-access/connection-role-assignments/list
method: GET
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 21 — Connections_ListConnectionRoleAssignments

## Commonly confused with

### Fabric 22 — Connections_AddConnectionRoleAssignment

Grants a brand-new role assignment on this connection to a principal, rather than reading the assignments that already exist.

Choose Fabric 22 when: the need is to give a new user, group, or service principal a role on this connection.
Choose this operation when: the need is to see the role assignments the connection already has.

### Fabric 24 — Connections_GetConnectionRoleAssignment

Retrieves a single, already-known role assignment by its own ID, rather than returning the full set of assignments on the connection.

Choose Fabric 24 when: the role assignment ID is already known and only that one record is needed.
Choose this operation when: the full set of role assignments on the connection is needed, or the assignment ID is not yet known.

### Fabric 25 — Connections_UpdateConnectionRoleAssignment

Changes the role held by an existing assignment, rather than reading the current assignments.

Choose Fabric 25 when: an existing assignment's role needs to change.
Choose this operation when: the goal is only to see the current assignments, not to change any of them.

### Fabric 23 — Connections_DeleteConnectionRoleAssignment

Removes an existing role assignment from the connection entirely, rather than reading the current assignments.

Choose Fabric 23 when: an existing assignment needs to be revoked.
Choose this operation when: the goal is only to see the current assignments, not to remove any of them.
