---
plane: Fabric
spotultra_id: "505"
operation_id: Workspaces_SetOutboundGatewayRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 505 — Workspaces_SetOutboundGatewayRules

## Use this when

1. I need to allow a workspace with outbound access protection to reach a specific on-premises data gateway.
2. I need to allow a workspace to reach a specific VNet data gateway that it currently cannot use.
3. I need to remove a gateway that should no longer be reachable outbound from a workspace.
4. I'm configuring a workspace's outbound gateway allow list right after enabling outbound access protection.
5. I need to block all gateways by default, allowing outbound access only to gateways I explicitly list.
