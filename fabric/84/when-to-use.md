---
plane: Fabric
spotultra_id: "84"
operation_id: Gateways_ShutdownGateway
capability: gateways/gateways/shutdown
method: POST
path: /v1/gateways/{gatewayId}/shutdown
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 84 — Gateways_ShutdownGateway

## Use this when

- You need to take a specific vnet data gateway offline right now, without deleting it.
- You're decommissioning use of a gateway temporarily and want to stop it running while keeping its configuration and identity intact for later.
- You want to halt a gateway as part of a maintenance window, and you're prepared to bring it back online afterward.
- You're responding to a security or cost concern and need to immediately stop a vnet gateway from running.
- You need to programmatically stop a gateway as part of an automated shutdown workflow, using a service principal or managed identity with admin rights on that gateway.
- You've confirmed the target is a vnet data gateway (not an on-premises gateway) and you have admin permission on it, and you want to change its running state to offline.
