---
plane: Fabric
spotultra_id: "504"
operation_id: Workspaces_GetOutboundGatewayRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 504 — Workspaces_GetOutboundGatewayRules

## Use this when

1. I want to see which on-premises or VNet data gateways a workspace with outbound access protection is currently permitted to reach.
2. I need to confirm whether a specific gateway is already on a workspace's outbound allow list.
3. I'm troubleshooting why a data pipeline can't reach a gateway and need to check the workspace's current outbound gateway rules.
4. I'm auditing which gateways a restricted workspace is allowed to use as part of a network security review.
5. I need the current outbound gateway rules and ETag before adding, removing, or replacing an allowed gateway.
