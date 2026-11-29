---
plane: Fabric
spotultra_id: "71"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 71 — Gateways_GetGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

Sibling 68 returns every gateway the caller can see, not one specific gateway record.

Choose Fabric 68 when: you need the full set of gateways available to the caller, for example to browse or search across all of them.
Choose this operation when: you already know a specific gateway's ID and want just that one record.

### Fabric 69 — Gateways_CreateGateway

Sibling 69 creates a brand new gateway resource in the tenant; it is a write operation (POST) that establishes a gateway that did not exist before.

Choose Fabric 69 when: you are provisioning a new gateway, such as registering a newly installed on-premises gateway or defining a new virtual network gateway.
Choose this operation when: the gateway already exists and you only want to read its current details.

### Fabric 70 — Gateways_DeleteGateway

Sibling 70 permanently removes a gateway by ID; it is a write operation (DELETE) that changes tenant state.

Choose Fabric 70 when: you want to decommission and remove a gateway that is no longer needed.
Choose this operation when: you want to inspect the gateway's details without affecting its existence.

### Fabric 72 — Gateways_UpdateGateway

Sibling 72 modifies an existing gateway's settings, such as its display name or configuration flags; it is a write operation (PATCH).

Choose Fabric 72 when: you need to change a gateway's configuration, such as its display name, load balancing setting, or connector permissions.
Choose this operation when: you only want to read the gateway's current configuration without changing anything.

### Fabric 73 — Gateways_CheckGatewayStatus

Sibling 73 actively checks the live connectivity and health status of a gateway or a gateway member, rather than returning its stored configuration record.

Choose Fabric 73 when: you need to know whether a gateway or gateway member is currently online and reachable.
Choose this operation when: you want the gateway's stored metadata and configuration, not a live health check.

### Fabric 78 — Gateways_RestartGateway

Sibling 78 restarts the gateway, an action that changes its running state; it is a write operation (POST).

Choose Fabric 78 when: you need to restart a gateway, for example to recover it from an unhealthy state or apply a configuration change that requires a restart.
Choose this operation when: you only want to read the gateway's details without affecting how it is running.

### Fabric 84 — Gateways_ShutdownGateway

Sibling 84 shuts down the gateway, an action that changes its running state; it is a write operation (POST).

Choose Fabric 84 when: you need to stop a gateway from running, for example to take it offline for maintenance.
Choose this operation when: you only want to read the gateway's details without affecting how it is running.

### PowerBI 121 — Gateways_GetGateways

Sibling 121 returns a list of every gateway the caller can see on the Power BI plane, not one specific gateway record.

Choose PowerBI 121 when: you need the full set of gateways available to the caller through the Power BI plane.
Choose this operation when: you already know a specific gateway's ID and want just that one record, on the Fabric plane.

### PowerBI 122 — Gateways_GetGateway

This is a plane difference: sibling 122 is the same semantic get-by-id operation as this one, but issued against the Power BI plane (api.powerbi.com) rather than the Fabric plane (api.fabric.microsoft.com).

Choose PowerBI 122 when: your integration authenticates and operates against the Power BI plane (api.powerbi.com) rather than Fabric.
Choose this operation when: your integration authenticates and operates against the Fabric plane (api.fabric.microsoft.com).
