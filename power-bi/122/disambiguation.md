---
plane: PowerBI
spotultra_id: "122"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 122 — Gateways_GetGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

This sibling lists every gateway the caller can see rather than fetching one gateway by its ID.

Choose Fabric 68 when: you want to enumerate all the gateways available to you, without already knowing a specific gateway ID.
Choose this operation when: you already have a specific gateway ID and want just that gateway's details.

### Fabric 69 — Gateways_CreateGateway

This sibling creates a brand-new gateway resource (POST) rather than reading an existing one.

Choose Fabric 69 when: you're registering a new virtual-network gateway that doesn't exist yet.
Choose this operation when: the gateway already exists and you want to retrieve its current details.

### Fabric 70 — Gateways_DeleteGateway

This sibling permanently removes a gateway by its ID (DELETE) rather than reading it.

Choose Fabric 70 when: you want to decommission and remove a gateway entirely.
Choose this operation when: you want to inspect a gateway's details without changing anything.

### Fabric 71 — Gateways_GetGateway

This is the same "get a single gateway by ID" operation, but issued on the Fabric plane (api.fabric.microsoft.com) instead of the Power BI plane (api.powerbi.com).

Choose Fabric 71 when: your integration authenticates against and calls the Fabric API surface.
Choose this operation when: your integration authenticates against and calls the Power BI REST API surface.

### Fabric 72 — Gateways_UpdateGateway

This sibling modifies an existing gateway's properties (PATCH) rather than reading it.

Choose Fabric 72 when: you need to change a gateway's configuration, such as its name or annotation.
Choose this operation when: you only need to view the gateway's current details, not change them.

### Fabric 73 — Gateways_CheckGatewayStatus

This sibling actively checks the live connectivity/health status of a gateway or gateway member (POST) rather than returning the gateway's stored record.

Choose Fabric 73 when: you specifically need a fresh, live connectivity/health check performed against the gateway.
Choose this operation when: you want the gateway's stored details, including its last-known status field, without triggering a live health check.

### Fabric 78 — Gateways_RestartGateway

This sibling restarts the gateway (POST), an action that changes its running state, rather than reading it.

Choose Fabric 78 when: the gateway needs to be restarted, for example to recover from a stuck state.
Choose this operation when: you only want to read the gateway's details, not restart it.

### Fabric 84 — Gateways_ShutdownGateway

This sibling shuts down the gateway (POST), an action that changes its running state, rather than reading it.

Choose Fabric 84 when: you need to power down or stop the gateway.
Choose this operation when: you only want to read the gateway's details, not shut it down.

### PowerBI 121 — Gateways_GetGateways

This sibling lists all gateways visible to the caller rather than fetching one gateway by its ID.

Choose PowerBI 121 when: you want the full list of gateways you have access to, without already knowing a specific gateway ID.
Choose this operation when: you already have a specific gateway ID and want just that gateway's details.
