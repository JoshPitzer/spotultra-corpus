---
plane: Fabric
spotultra_id: "70"
operation_id: Gateways_DeleteGateway
capability: gateways/gateways/delete
method: DELETE
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 70 — Gateways_DeleteGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

Listing returns every gateway the caller can see, while this operation removes exactly one gateway identified by ID.

Choose Fabric 68 when: the person wants to see or enumerate all gateways available to them, not remove anything.
Choose this operation when: the person already knows the specific gateway ID and wants it permanently deleted.

### Fabric 69 — Gateways_CreateGateway

Creating adds a brand-new gateway registration to the tenant using a POST request, the opposite lifecycle action from deleting.

Choose Fabric 69 when: the person wants to register or set up a new gateway.
Choose this operation when: the person wants to remove an existing gateway, not add one.

### Fabric 71 — Gateways_GetGateway

Getting retrieves the details of a single existing gateway by ID via GET, without changing tenant state.

Choose Fabric 71 when: the person wants to view or inspect a gateway's current configuration or details.
Choose this operation when: the person wants that gateway permanently removed, not just viewed.

### Fabric 72 — Gateways_UpdateGateway

Updating modifies properties of an existing gateway (via PATCH) while leaving the gateway itself in place.

Choose Fabric 72 when: the person wants to change settings on a gateway that should continue to exist.
Choose this operation when: the person wants the gateway itself gone entirely, not modified.

### Fabric 73 — Gateways_CheckGatewayStatus

Checking status queries the live connectivity or health of a gateway or gateway member without altering or removing it.

Choose Fabric 73 when: the person wants to know if a gateway is online, reachable, or healthy right now.
Choose this operation when: the person's goal is permanent removal, not a health check.

### Fabric 78 — Gateways_RestartGateway

Restarting cycles the gateway service so it comes back online, keeping the gateway registration intact.

Choose Fabric 78 when: the person wants a misbehaving or stuck gateway restarted so it keeps working.
Choose this operation when: the person wants the gateway deleted outright, not restarted.

### Fabric 84 — Gateways_ShutdownGateway

Shutting down stops the gateway from running while preserving its registration for a possible future restart.

Choose Fabric 84 when: the person wants to temporarily take a gateway offline but keep it available for later.
Choose this operation when: the person wants the gateway's registration permanently deleted, not just powered off.

### PowerBI 121 — Gateways_GetGateways

This is the Power BI plane's list operation, returning all gateways visible to the caller in Power BI rather than removing anything, and it operates on the Power BI host rather than the Fabric host.

Choose PowerBI 121 when: the person is working in a Power BI context and wants to enumerate their gateways.
Choose this operation when: the person wants a single Fabric-plane gateway permanently deleted by ID.

### PowerBI 122 — Gateways_GetGateway

This is the Power BI plane's get-by-ID operation, retrieving details of one gateway on the Power BI host without deleting it.

Choose PowerBI 122 when: the person is working in a Power BI context and wants to view one gateway's details.
Choose this operation when: the person wants a single Fabric-plane gateway permanently deleted by ID.
