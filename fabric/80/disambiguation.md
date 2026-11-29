---
plane: Fabric
spotultra_id: "80"
operation_id: Gateways_AddGatewayRoleAssignment
capability: user-access/gateway-role-assignments/add
method: POST
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 80 — Gateways_AddGatewayRoleAssignment

## Commonly confused with

### Fabric 79 — Gateways_ListGatewayRoleAssignments

Reads the role assignments a gateway already has, rather than creating a new one.

Choose Fabric 79 when: the need is to see who currently has access to the gateway.
Choose this operation when: the need is to grant a new principal a role it does not yet have.

### Fabric 82 — Gateways_GetGatewayRoleAssignment

Retrieves one existing role assignment by its ID, rather than creating a new assignment.

Choose Fabric 82 when: an assignment already exists and its current details are needed.
Choose this operation when: no assignment exists yet for the principal and one needs to be created.

### Fabric 83 — Gateways_UpdateGatewayRoleAssignment

Changes the role on an assignment the principal already holds, rather than creating a first-time grant.

Choose Fabric 83 when: the principal already has a role on the gateway and that role needs to change.
Choose this operation when: the principal has no role on the gateway yet.

### Fabric 81 — Gateways_DeleteGatewayRoleAssignment

Removes an existing role assignment, rather than creating one.

Choose Fabric 81 when: a principal's access to the gateway needs to be revoked.
Choose this operation when: a principal needs to be granted access it doesn't currently have.
