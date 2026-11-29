---
plane: Fabric
spotultra_id: "81"
operation_id: Gateways_DeleteGatewayRoleAssignment
capability: user-access/gateway-role-assignments/delete
method: DELETE
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 81 — Gateways_DeleteGatewayRoleAssignment

## Commonly confused with

### Fabric 79 — Gateways_ListGatewayRoleAssignments

Reads all role assignments on the gateway, rather than removing one.

Choose Fabric 79 when: the need is to see who currently has access, not to remove anyone.
Choose this operation when: a specific assignment needs to be removed.

### Fabric 80 — Gateways_AddGatewayRoleAssignment

Creates a new role assignment for a principal, rather than removing one that already exists.

Choose Fabric 80 when: a principal needs to be granted access it doesn't currently have.
Choose this operation when: a principal's existing access needs to be revoked.

### Fabric 82 — Gateways_GetGatewayRoleAssignment

Reads the assignment's properties, rather than removing it.

Choose Fabric 82 when: only the assignment's current details need to be confirmed, with no removal intended.
Choose this operation when: the assignment itself needs to be removed.

### Fabric 83 — Gateways_UpdateGatewayRoleAssignment

Changes the role held by an assignment, rather than removing the assignment entirely.

Choose Fabric 83 when: the principal should keep access to the gateway, just at a different role.
Choose this operation when: the principal's access to the gateway should be revoked completely.
