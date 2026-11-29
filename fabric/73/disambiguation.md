---
plane: Fabric
spotultra_id: "73"
operation_id: Gateways_CheckGatewayStatus
capability: gateways/gateways/check-status
method: POST
path: /v1/gateways/{gatewayId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 73 — Gateways_CheckGatewayStatus

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

Listing every gateway a caller has permission for is a different task from probing the live connectivity of one specific gateway.

Choose Fabric 68 when: you want the full list of gateways available to you, including on-premises, on-premises (personal mode), and virtual network gateways.
Choose this operation when: you already have a specific gateway's ID and want to know its current online/offline status.

### Fabric 69 — Gateways_CreateGateway

Creating a gateway registers a brand new gateway resource; it does not report on the health of an existing one.

Choose Fabric 69 when: you need to register a new gateway that doesn't exist yet.
Choose this operation when: the gateway already exists and you want to check whether it is currently reachable.

### Fabric 70 — Gateways_DeleteGateway

Deleting a gateway permanently removes it by ID; it does not report anything about connectivity.

Choose Fabric 70 when: you want to remove a gateway you no longer need.
Choose this operation when: you want to check the live status of a gateway that should keep existing.

### Fabric 71 — Gateways_GetGateway

Getting a gateway returns its stored configuration record as saved by the service, not a live connectivity probe.

Choose Fabric 71 when: you want the gateway's saved details, such as its configuration and metadata as currently on file.
Choose this operation when: you want to know whether the gateway is actually online right now, including live error details and upgrade state.

### Fabric 72 — Gateways_UpdateGateway

Updating a gateway changes its stored configuration fields; it does not check or report connectivity.

Choose Fabric 72 when: you need to modify a gateway's configuration, such as its name or settings.
Choose this operation when: you want to verify the gateway's current online/offline status without changing anything.

### Fabric 78 — Gateways_RestartGateway

Restarting a gateway actively changes its running state by cycling it, whereas checking status only reads that state.

Choose Fabric 78 when: you need to restart the gateway, for example to recover it from a bad state or apply a change that requires a restart.
Choose this operation when: you only want to observe whether the gateway is online or offline, without restarting it.

### Fabric 84 — Gateways_ShutdownGateway

Shutting down a gateway actively changes its running state by turning it off, whereas checking status only reads that state.

Choose Fabric 84 when: you need to shut the gateway down, for example to take it out of service.
Choose this operation when: you only want to observe whether the gateway is online or offline, without shutting it down.

### PowerBI 121 — Gateways_GetGateways

This is the Power BI plane equivalent of listing gateways, returning the full set of gateways for the caller rather than probing one gateway's live health.

Choose PowerBI 121 when: you're working in the Power BI REST API surface and want the list of all gateways available to you.
Choose this operation when: you're working in the Fabric REST API surface and want the live status of one specific gateway.

### PowerBI 122 — Gateways_GetGateway

This is the Power BI plane equivalent of getting a single gateway's stored record by ID, not a live connectivity check.

Choose PowerBI 122 when: you're working in the Power BI REST API surface and want a single gateway's stored details by ID.
Choose this operation when: you're working in the Fabric REST API surface and want to actively check whether the gateway is online or offline.
