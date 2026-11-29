---
plane: Fabric
spotultra_id: "72"
operation_id: Gateways_UpdateGateway
capability: gateways/gateways/update
method: PATCH
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 72 — Gateways_UpdateGateway

## Use this when

- You need to rename a gateway so its display name is clearer or matches a new naming convention.
- You already know which gateway needs changing (you have its ID) and just need to change one or more of its settings.
- You want to turn on or off whether an on-premises gateway allows cloud connections to refresh through it.
- You want to control whether custom connectors can be used with an on-premises gateway.
- You need to switch how a gateway cluster balances requests among its members, such as moving between failover and even distribution.
- You need to adjust a virtual network gateway's sizing, such as changing the minimum or maximum number of member gateways, or how long it waits before going into auto-sleep due to inactivity.
- You need to reassign a virtual network gateway to a different Fabric licensing capacity.
