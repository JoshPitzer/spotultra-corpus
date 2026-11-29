---
plane: Fabric
spotultra_id: "83"
operation_id: Gateways_UpdateGatewayRoleAssignment
capability: user-access/gateway-role-assignments/update
method: PATCH
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 83 — Gateways_UpdateGatewayRoleAssignment

## Use this when

- I want to promote someone who already creates connections through a gateway so they can also reshare that ability.
- I need to make an existing gateway user a full administrator without removing and re-adding their access.
- I want to reduce a principal's role on a gateway from Admin or ConnectionCreatorWithResharing down to plain ConnectionCreator.
- A service principal's access level on a gateway needs to change now that its automation's requirements have grown.
- I need to correct a role that was assigned at the wrong level when the gateway was first shared.
