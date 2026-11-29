---
plane: Fabric
spotultra_id: "79"
operation_id: Gateways_ListGatewayRoleAssignments
capability: user-access/gateway-role-assignments/list
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 79 — Gateways_ListGatewayRoleAssignments

## Use this when

- I want to see everyone who currently has admin or connection-creator access to a specific data gateway.
- I need to check what role a particular person or service principal holds on a gateway before deciding what to change.
- I'm auditing a gateway to confirm nobody unexpected has been granted admin rights.
- I need to find the role assignment ID for a principal on a gateway so I can update or remove it later.
- I want to confirm a recently granted gateway permission actually took effect.
- I'm reviewing a gateway before an access review and need the complete, current list of who can administer it or create connections through it.
