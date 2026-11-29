---
plane: Fabric
spotultra_id: "82"
operation_id: Gateways_GetGatewayRoleAssignment
capability: user-access/gateway-role-assignments/get
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 82 — Gateways_GetGatewayRoleAssignment

## Use this when

- I already know the exact gateway role assignment ID and just need to confirm what role it currently grants.
- I want to double-check a specific person's role on a gateway right after granting or changing it, using the assignment ID I already have.
- I need to verify one particular gateway assignment's details before deciding whether to update or remove it.
- A support ticket references a specific gateway role assignment ID, and I need to look up exactly what it grants.
- I'm confirming that one specific principal still holds the role it was originally given on a gateway.
