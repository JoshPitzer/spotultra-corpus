---
plane: Fabric
spotultra_id: "71"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 71 — Gateways_GetGateway

## Use this when

- You have a gateway's ID and want to see its current details before using it.
- You need to confirm what type a gateway is (on-premises, on-premises personal, virtual network, or streaming virtual network) before deciding how to configure a connection through it.
- You want to check an on-premises gateway's installed version or how many cluster members it has.
- You need the gateway's public key to encrypt credentials before creating or updating a connection.
- You want to verify whether cloud connection refresh or custom connectors are currently allowed on a specific on-premises gateway.
- You need to check a virtual network gateway's capacity assignment, auto-sleep setting, or member gateway count limits.
- You want to confirm a gateway still exists and that you still have access to it before referencing it elsewhere.
