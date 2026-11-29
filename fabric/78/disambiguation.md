---
plane: Fabric
spotultra_id: "78"
operation_id: Gateways_RestartGateway
capability: gateways/gateways/restart
method: POST
path: /v1/gateways/{gatewayId}/restart
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 78 — Gateways_RestartGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

This sibling lists all gateways the caller has permission for rather than acting on one specific gateway.

Choose Fabric 68 when: you want to see every gateway available to you, such as browsing or auditing the gateways in your tenant.
Choose this operation when: you already know the specific gateway you want restarted and need to act on it.

### Fabric 69 — Gateways_CreateGateway

This sibling creates a brand new gateway resource rather than acting on an existing one.

Choose Fabric 69 when: you need to register a new gateway that does not exist yet.
Choose this operation when: the gateway already exists and you need to restart it.

### Fabric 70 — Gateways_DeleteGateway

This sibling permanently removes a gateway by ID rather than restarting it.

Choose Fabric 70 when: you want to permanently remove a gateway you no longer need.
Choose this operation when: you want the gateway to keep existing but come back online in a fresh running state.

### Fabric 71 — Gateways_GetGateway

This sibling retrieves the details of a single gateway by ID without changing anything about it.

Choose Fabric 71 when: you just want to read a gateway's current details, such as its name, type, or configuration.
Choose this operation when: you want to change the gateway's running state by restarting it, not just read its details.

### Fabric 72 — Gateways_UpdateGateway

This sibling updates a gateway's configurable properties, such as its name or settings, without changing whether it is running.

Choose Fabric 72 when: you need to change a gateway's properties or configuration.
Choose this operation when: you want to cycle the gateway's running state, not modify its stored properties.

### Fabric 73 — Gateways_CheckGatewayStatus

This sibling checks the live connectivity or health status of a gateway or gateway member without changing its state.

Choose Fabric 73 when: you want to know whether a gateway is currently healthy or reachable, with no side effects.
Choose this operation when: you want to actively change the gateway's state by restarting it, not merely check its status.

### Fabric 84 — Gateways_ShutdownGateway

This sibling shuts the gateway down and leaves it offline, rather than bringing it back online.

Choose Fabric 84 when: you want the gateway taken offline and kept offline.
Choose this operation when: you want the gateway to come back online after being cycled, rather than remain shut down.

### PowerBI 121 — Gateways_GetGateways

This sibling belongs to the Power BI plane and lists all gateways the caller has permission for, rather than acting on one specific gateway.

Choose PowerBI 121 when: you are working in the Power BI plane and want to enumerate the gateways available to you.
Choose this operation when: you are working in the Fabric plane and need to restart a specific vnet data gateway.

### PowerBI 122 — Gateways_GetGateway

This sibling belongs to the Power BI plane and retrieves the details of a single gateway by ID without changing its running state.

Choose PowerBI 122 when: you are working in the Power BI plane and want to read a single gateway's details.
Choose this operation when: you are working in the Fabric plane and need to change the gateway's running state by restarting it.
