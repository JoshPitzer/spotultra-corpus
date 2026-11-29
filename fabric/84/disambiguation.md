---
plane: Fabric
spotultra_id: "84"
operation_id: Gateways_ShutdownGateway
capability: gateways/gateways/shutdown
method: POST
path: /v1/gateways/{gatewayId}/shutdown
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 84 — Gateways_ShutdownGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

This id shuts down a specific gateway, while sibling 68 (list) lists all gateways rather than acting on any single one.

Choose Fabric 68 when: you want to see every gateway available to you, not change any of their running states.
Choose this operation when: you already know which gateway to shut down and want to stop it.

### Fabric 69 — Gateways_CreateGateway

This id shuts down an existing gateway, while sibling 69 (create) provisions a brand-new gateway resource.

Choose Fabric 69 when: you need to set up a new gateway that doesn't exist yet.
Choose this operation when: a gateway already exists and you want to take it offline.

### Fabric 70 — Gateways_DeleteGateway

This id shuts down the gateway but leaves its resource record in place; sibling 70 (delete) permanently deletes the gateway resource by id.

Choose Fabric 70 when: you want the gateway resource itself gone for good, not just stopped.
Choose this operation when: you want the gateway offline but still want to keep the resource for later use.

### Fabric 71 — Gateways_GetGateway

This id shuts down the gateway, while sibling 71 (get) only retrieves details about a single gateway by id without changing anything.

Choose Fabric 71 when: you want to read a gateway's current details or status without affecting it.
Choose this operation when: you want to actively stop the gateway from running.

### Fabric 72 — Gateways_UpdateGateway

This id shuts down the gateway, changing its running state; sibling 72 (update) updates an existing gateway's properties (such as name or settings) by id, not its running state.

Choose Fabric 72 when: you need to change configuration details of a gateway while it keeps running.
Choose this operation when: you want to stop the gateway from running, not edit its settings.

### Fabric 73 — Gateways_CheckGatewayStatus

This id shuts down the gateway, changing its running state; sibling 73 (check-status) checks the live connectivity/health status of a gateway or gateway member without changing its state.

Choose Fabric 73 when: you just want to know whether a gateway or gateway member is currently healthy and reachable.
Choose this operation when: you want to actively stop the gateway rather than just check on it.

### Fabric 78 — Gateways_RestartGateway

This id shuts the gateway down and leaves it offline; sibling 78 (restart) restarts the gateway, bringing it back online rather than stopping it.

Choose Fabric 78 when: you want a gateway that's stopped or misbehaving to come back online.
Choose this operation when: you want a running gateway to stop and stay offline.

### PowerBI 121 — Gateways_GetGateways

This id shuts down a gateway on the Fabric plane, while sibling 121 (list) is a Power BI plane operation that lists all gateways available to the caller.

Choose PowerBI 121 when: you're working in the Power BI plane and want a full list of gateways.
Choose this operation when: you're working in the Fabric plane and want to stop a specific gateway from running.

### PowerBI 122 — Gateways_GetGateway

This id shuts down a gateway on the Fabric plane, while sibling 122 (get) is a Power BI plane operation that retrieves a single gateway's details by id without changing anything.

Choose PowerBI 122 when: you're working in the Power BI plane and want to read details about one gateway.
Choose this operation when: you're working in the Fabric plane and want to actively stop a gateway from running.
