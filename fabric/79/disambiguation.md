---
plane: Fabric
spotultra_id: "79"
operation_id: Gateways_ListGatewayRoleAssignments
capability: user-access/gateway-role-assignments/list
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 79 — Gateways_ListGatewayRoleAssignments

## Commonly confused with

### Fabric 80 — Gateways_AddGatewayRoleAssignment

Grants a brand-new role assignment on this gateway to a principal, rather than reading the assignments that already exist.

Choose Fabric 80 when: the need is to give a new user, group, or service principal a role on this gateway.
Choose this operation when: the need is to see the role assignments the gateway already has.

### Fabric 82 — Gateways_GetGatewayRoleAssignment

Retrieves a single, already-known role assignment by its own ID, rather than returning the full set of assignments on the gateway.

Choose Fabric 82 when: the role assignment ID is already known and only that one record is needed.
Choose this operation when: the full set of role assignments on the gateway is needed, or the assignment ID is not yet known.

### Fabric 83 — Gateways_UpdateGatewayRoleAssignment

Changes the role held by an existing assignment, rather than reading the current assignments.

Choose Fabric 83 when: an existing assignment's role needs to change.
Choose this operation when: the goal is only to see the current assignments, not to change any of them.

### Fabric 81 — Gateways_DeleteGatewayRoleAssignment

Removes an existing role assignment from the gateway entirely, rather than reading the current assignments.

Choose Fabric 81 when: an existing assignment needs to be revoked.
Choose this operation when: the goal is only to see the current assignments, not to remove any of them.
