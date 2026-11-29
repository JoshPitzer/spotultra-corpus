---
plane: Fabric
spotultra_id: "68"
operation_id: Gateways_ListGateways
capability: gateways/gateways/list
method: GET
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 68 — Gateways_ListGateways

## Commonly confused with

### Fabric 69 — Gateways_CreateGateway

This sibling creates a brand new gateway rather than returning existing ones.

Choose Fabric 69 when: you need to register a new virtual network gateway that doesn't exist yet.
Choose this operation when: you want to see the gateways that already exist and that you have permission for.

### Fabric 70 — Gateways_DeleteGateway

This sibling removes a single existing gateway identified by its ID, rather than returning a collection.

Choose Fabric 70 when: you already know which gateway you want removed and need to delete it permanently.
Choose this operation when: you want to enumerate the gateways you have permission for, not remove any of them.

### Fabric 71 — Gateways_GetGateway

This sibling retrieves the full detail of one specific gateway identified by its ID, rather than a list of all gateways.

Choose Fabric 71 when: you already have a gateway's ID and want its full current details.
Choose this operation when: you don't yet have a specific gateway ID, or you want the whole set of gateways you have permission for, not just one.

### Fabric 72 — Gateways_UpdateGateway

This sibling changes settings on a single existing gateway identified by its ID, rather than reading a collection.

Choose Fabric 72 when: you need to modify configuration such as a gateway's display name or load balancing setting.
Choose this operation when: you want to read which gateways you have permission for, not change any of their settings.

### Fabric 73 — Gateways_CheckGatewayStatus

This sibling checks live connectivity or health of a specific gateway or gateway member, rather than listing all gateways.

Choose Fabric 73 when: you need to know whether a particular gateway is currently online and reachable.
Choose this operation when: you want the set of gateways available to you, not the live health of one gateway.

### Fabric 78 — Gateways_RestartGateway

This sibling restarts a specific gateway, rather than returning information about any gateway.

Choose Fabric 78 when: you need to restart a gateway that's misbehaving or needs a refresh.
Choose this operation when: you want to see which gateways exist and are available to you, not restart one.

### Fabric 84 — Gateways_ShutdownGateway

This sibling shuts down a specific gateway, rather than returning information about any gateway.

Choose Fabric 84 when: you need to power down a gateway that should stop running.
Choose this operation when: you want to view the gateways you have permission for, not shut one down.

### PowerBI 121 — Gateways_GetGateways

This sibling is the same semantic list-all-gateways operation but issued against the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 121 when: your integration is built against the Power BI REST API surface and calls `api.powerbi.com`.
Choose this operation when: your integration is built against the Fabric REST API surface and calls `api.fabric.microsoft.com`.

### PowerBI 122 — Gateways_GetGateway

This sibling retrieves a single gateway by ID on the Power BI plane, rather than listing all gateways.

Choose PowerBI 122 when: you already have a specific gateway's ID and are working against the Power BI API surface.
Choose this operation when: you want the full set of gateways you have permission for on the Fabric API surface, not one gateway on Power BI.
