---
plane: Fabric
spotultra_id: "72"
operation_id: Gateways_UpdateGateway
capability: gateways/gateways/update
method: PATCH
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 72 — Gateways_UpdateGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

This sibling returns every gateway the caller can see, rather than changing a single gateway's properties.

Choose Fabric 68 when: you want a full listing of all gateways so you can find one, count them, or review them as a set.
Choose this operation when: you already know a specific gateway's ID and want to change one or more of its properties.

### Fabric 69 — Gateways_CreateGateway

This sibling registers a brand-new gateway (a POST), rather than modifying a gateway that already exists.

Choose Fabric 69 when: no matching gateway exists yet and you need to bring a new one into being.
Choose this operation when: the gateway already exists and you only need to change its settings.

### Fabric 70 — Gateways_DeleteGateway

This sibling permanently removes a gateway by ID, rather than changing any of its properties.

Choose Fabric 70 when: you want the gateway to stop existing entirely.
Choose this operation when: you want the gateway to keep existing but with different property values.

### Fabric 71 — Gateways_GetGateway

This sibling only reads and returns a single gateway's current details; it makes no changes.

Choose Fabric 71 when: you just want to see a gateway's current settings without changing anything.
Choose this operation when: you want to actually change one or more of a gateway's settings.

### Fabric 73 — Gateways_CheckGatewayStatus

This sibling checks the live connectivity or health of a gateway or gateway member; it does not alter any stored gateway property.

Choose Fabric 73 when: you want to know whether a gateway is currently reachable or healthy.
Choose this operation when: you want to change a stored property of the gateway, such as its name or configuration.

### Fabric 78 — Gateways_RestartGateway

This sibling restarts the gateway process rather than changing its stored configuration values.

Choose Fabric 78 when: the gateway needs to be restarted, for example to recover from a stuck or unresponsive state.
Choose this operation when: you want to edit configuration such as the display name, load balancing setting, or sizing bounds.

### Fabric 84 — Gateways_ShutdownGateway

This sibling shuts the gateway down rather than changing any of its configuration properties.

Choose Fabric 84 when: you want to stop the gateway from running.
Choose this operation when: you want the gateway to keep running but with updated settings.

### PowerBI 121 — Gateways_GetGateways

This sibling is the Power BI plane's listing operation, returning all gateways visible to the caller rather than modifying one.

Choose PowerBI 121 when: you are working in the Power BI plane and want a list of gateways rather than to change one.
Choose this operation when: you are working in the Fabric plane and want to change a specific gateway's properties.

### PowerBI 122 — Gateways_GetGateway

This sibling is the Power BI plane's read operation for a single gateway; it returns details without changing anything.

Choose PowerBI 122 when: you are working in the Power BI plane and only need to view a gateway's current details.
Choose this operation when: you are working in the Fabric plane and want to actually update the gateway's properties.
