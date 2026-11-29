---
plane: Fabric
spotultra_id: "83"
operation_id: Gateways_UpdateGatewayRoleAssignment
capability: user-access/gateway-role-assignments/update
method: PATCH
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 83 — Gateways_UpdateGatewayRoleAssignment

## Commonly confused with

### Fabric 79 — Gateways_ListGatewayRoleAssignments

Reads all role assignments on the gateway, rather than modifying one.

Choose Fabric 79 when: the need is to see the current assignments, not change any of them.
Choose this operation when: an existing assignment's role needs to change.

### Fabric 80 — Gateways_AddGatewayRoleAssignment

Creates a brand-new role assignment for a principal that has none, rather than changing a role a principal already holds.

Choose Fabric 80 when: the principal has no role on the gateway yet.
Choose this operation when: the principal already has a role on the gateway and that role needs to change.

### Fabric 82 — Gateways_GetGatewayRoleAssignment

Reads the assignment's current properties, rather than changing them.

Choose Fabric 82 when: only the current role needs to be confirmed, with no change intended.
Choose this operation when: the assignment's role needs to actually be changed.

### Fabric 81 — Gateways_DeleteGatewayRoleAssignment

Removes the role assignment entirely, rather than changing its role.

Choose Fabric 81 when: the principal's access to the gateway should be revoked completely.
Choose this operation when: the principal should keep access to the gateway, just at a different role.
