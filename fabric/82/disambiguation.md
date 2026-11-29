---
plane: Fabric
spotultra_id: "82"
operation_id: Gateways_GetGatewayRoleAssignment
capability: user-access/gateway-role-assignments/get
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 82 — Gateways_GetGatewayRoleAssignment

## Commonly confused with

### Fabric 79 — Gateways_ListGatewayRoleAssignments

Returns every role assignment on the gateway, rather than one specific assignment already identified by ID.

Choose Fabric 79 when: the assignment ID is not yet known, or the full set of assignments on the gateway is needed.
Choose this operation when: the exact assignment ID is already known and only that one record is needed.

### Fabric 80 — Gateways_AddGatewayRoleAssignment

Creates a new role assignment for a principal, rather than reading an assignment that already exists.

Choose Fabric 80 when: the principal has no role on the gateway yet and one needs to be granted.
Choose this operation when: the assignment already exists and its current details are needed.

### Fabric 83 — Gateways_UpdateGatewayRoleAssignment

Changes the role held by an existing assignment, rather than just reading its current properties.

Choose Fabric 83 when: an existing assignment's role needs to change.
Choose this operation when: only the current state of the assignment needs to be confirmed, with no change intended.

### Fabric 81 — Gateways_DeleteGatewayRoleAssignment

Removes the role assignment from the gateway, rather than reading its properties.

Choose Fabric 81 when: the assignment needs to be revoked entirely.
Choose this operation when: the assignment should stay in place and only its details need to be read.
