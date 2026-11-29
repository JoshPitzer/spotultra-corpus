---
plane: Fabric
spotultra_id: "76"
operation_id: Gateways_UpdateGatewayMember
capability: gateways/gateway-members/update
method: PATCH
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 76 — Gateways_UpdateGatewayMember

## Use this when

- You need to rename a gateway member to something more recognizable, such as reflecting the machine's role or location.
- You want to temporarily take a gateway member out of service by disabling it, without removing it from the cluster.
- A gateway member that was disabled for maintenance is ready to be re-enabled.
- You're standardizing the display names of gateway members across a cluster to match a naming convention.
- An administrator needs to toggle a specific gateway member's enabled state as part of planned maintenance or failover testing.
