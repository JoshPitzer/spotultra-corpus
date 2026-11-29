---
plane: PowerBI
spotultra_id: "121"
operation_id: Gateways_GetGateways
capability: gateways/gateways/list
method: GET
path: /v1.0/myorg/gateways
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 121 — Gateways_GetGateways

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

This is the same list-gateways operation issued against the Fabric plane (`api.fabric.microsoft.com`) instead of the Power BI plane.

Choose Fabric 68 when: the caller is operating through the Fabric API surface and wants a list of gateways via the Fabric plane endpoint.
Choose this operation when: the caller is operating through the Power BI REST API surface (`api.powerbi.com`) and wants a list of gateways via the Power BI plane endpoint.

### Fabric 69 — Gateways_CreateGateway

This sibling creates a brand-new gateway resource (POST), rather than listing existing ones.

Choose Fabric 69 when: the caller needs to register or provision a new gateway.
Choose this operation when: the caller wants to see the gateways that already exist and that they administer.

### Fabric 70 — Gateways_DeleteGateway

This sibling removes a specific, already-known gateway by its ID (DELETE), rather than listing gateways.

Choose Fabric 70 when: the caller wants to delete one specific gateway they already have the ID for.
Choose this operation when: the caller wants to see the full set of gateways they administer, not delete one.

### Fabric 71 — Gateways_GetGateway

This sibling retrieves the details of one specific, already-known gateway by its ID (GET), rather than every gateway.

Choose Fabric 71 when: the caller already knows a specific gateway's ID and wants that single gateway's details.
Choose this operation when: the caller doesn't yet know which gateway ID they need and wants the full list.

### Fabric 72 — Gateways_UpdateGateway

This sibling modifies the configuration of one specific, already-known gateway (PATCH), rather than listing gateways.

Choose Fabric 72 when: the caller wants to change settings on a specific gateway they already have the ID for.
Choose this operation when: the caller wants to view the set of gateways they administer, not modify one.

### Fabric 73 — Gateways_CheckGatewayStatus

This sibling checks the live connectivity/health status of one specific gateway or gateway member (POST), rather than returning an inventory of gateways.

Choose Fabric 73 when: the caller wants to actively verify whether one particular gateway is currently online and reachable.
Choose this operation when: the caller wants an inventory of the gateways they administer, including each one's reported status field.

### Fabric 78 — Gateways_RestartGateway

This sibling restarts a specific, already-known gateway (POST), an action that changes gateway state rather than listing it.

Choose Fabric 78 when: the caller wants to restart a specific gateway they already have the ID for.
Choose this operation when: the caller wants to see which gateways exist, not restart one.

### Fabric 84 — Gateways_ShutdownGateway

This sibling shuts down a specific, already-known gateway (POST), an action that changes gateway state rather than listing it.

Choose Fabric 84 when: the caller wants to shut down a specific gateway they already have the ID for.
Choose this operation when: the caller wants an inventory of the gateways they administer, not to change any gateway's running state.

### PowerBI 122 — Gateways_GetGateway

This sibling retrieves the details of one specific, already-known gateway by its ID (GET), rather than every gateway.

Choose PowerBI 122 when: the caller already knows a specific gateway's ID and wants only that gateway's details.
Choose this operation when: the caller doesn't have a specific gateway ID yet and wants the full list of gateways they administer.
