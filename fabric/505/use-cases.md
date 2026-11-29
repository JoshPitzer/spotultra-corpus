---
plane: Fabric
spotultra_id: "505"
operation_id: Workspaces_SetOutboundGatewayRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 505 — Workspaces_SetOutboundGatewayRules

## 1. Adding a newly deployed gateway to the allow list

A team deploys a new on-premises data gateway that a restricted workspace needs to reach. An administrator submits an updated outbound gateway rule list that includes the new gateway's ID so pipelines can start using it.

## 2. Removing a decommissioned gateway

A VNet data gateway is being retired and should no longer be reachable outbound from a workspace. An administrator submits a new gateway rule list that omits the retired gateway's ID, closing off outbound access to it.

## 3. Locking outbound gateway access to a fixed set

Right after enabling outbound access protection on a workspace, a security team submits the complete set of approved gateways with the default action set to Deny, so only explicitly listed gateways remain reachable outbound.
