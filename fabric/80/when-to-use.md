---
plane: Fabric
spotultra_id: "80"
operation_id: Gateways_AddGatewayRoleAssignment
capability: user-access/gateway-role-assignments/add
method: POST
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 80 — Gateways_AddGatewayRoleAssignment

## Use this when

- I need to give a coworker permission to create connections through a gateway they don't yet have any role on.
- I want to let a group create connections and reshare that ability with others by granting the resharing role.
- I need to grant a service principal or managed identity access to a gateway so an automated process can create connections through it.
- I want to make another user a full administrator of a gateway.
- I'm onboarding a new team member and need to add them to the gateways their project depends on.
- I need to grant the entire tenant connection-creator access to a gateway that should be broadly usable.
