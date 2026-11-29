---
plane: Fabric
spotultra_id: "22"
operation_id: Connections_AddConnectionRoleAssignment
capability: user-access/connection-role-assignments/add
method: POST
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 22 — Connections_AddConnectionRoleAssignment

## Commonly confused with

### Fabric 21 — Connections_ListConnectionRoleAssignments

Reads the role assignments a connection already has, rather than creating a new one.

Choose Fabric 21 when: the need is to see who currently has access to the connection.
Choose this operation when: the need is to grant a new principal a role it does not yet have.

### Fabric 24 — Connections_GetConnectionRoleAssignment

Retrieves one existing role assignment by its ID, rather than creating a new assignment.

Choose Fabric 24 when: an assignment already exists and its current details are needed.
Choose this operation when: no assignment exists yet for the principal and one needs to be created.

### Fabric 25 — Connections_UpdateConnectionRoleAssignment

Changes the role on an assignment the principal already holds, rather than creating a first-time grant.

Choose Fabric 25 when: the principal already has a role on the connection and that role needs to change.
Choose this operation when: the principal has no role on the connection yet.

### Fabric 23 — Connections_DeleteConnectionRoleAssignment

Removes an existing role assignment, rather than creating one.

Choose Fabric 23 when: a principal's access to the connection needs to be revoked.
Choose this operation when: a principal needs to be granted access it doesn't currently have.
