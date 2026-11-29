---
plane: Fabric
spotultra_id: "69"
operation_id: Gateways_CreateGateway
capability: gateways/gateways/create
method: POST
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 69 — Gateways_CreateGateway

## Commonly confused with

### Fabric 68 — Gateways_ListGateways

This sibling returns the full set of existing gateways rather than creating one; it is a read operation, not a write.

Choose Fabric 68 when: you want to see all the gateways that already exist in the tenant.
Choose this operation when: you need to bring a new gateway into existence.

### Fabric 70 — Gateways_DeleteGateway

This sibling removes an existing gateway identified by its ID; it is a destructive operation on an already-created resource, the opposite of creation.

Choose Fabric 70 when: you need to permanently remove a gateway that already exists.
Choose this operation when: you need a new gateway to exist, not to remove one.

### Fabric 71 — Gateways_GetGateway

This sibling fetches the details of a single, already-existing gateway by its ID; it never creates anything.

Choose Fabric 71 when: you already know a gateway's ID and want to look up its current details.
Choose this operation when: the gateway does not yet exist and needs to be created first.

### Fabric 72 — Gateways_UpdateGateway

This sibling modifies properties of a gateway that already exists, identified by its ID; it changes settings on an existing resource rather than provisioning a new one.

Choose Fabric 72 when: a gateway already exists and you need to change its settings.
Choose this operation when: no gateway exists yet and one needs to be provisioned.

### Fabric 73 — Gateways_CheckGatewayStatus

This sibling checks the live connectivity or health status of an existing gateway or gateway member; it inspects state, it does not provision resources.

Choose Fabric 73 when: you want to know whether an existing gateway or gateway member is currently online and healthy.
Choose this operation when: there is no gateway yet to check the status of.

### Fabric 78 — Gateways_RestartGateway

This sibling restarts an already-existing gateway; it is a lifecycle action on a resource that has already been created.

Choose Fabric 78 when: an existing gateway needs to be restarted, for example after a configuration change or to recover from an issue.
Choose this operation when: the gateway does not exist yet and needs to be created before any lifecycle action can apply.

### Fabric 84 — Gateways_ShutdownGateway

This sibling shuts down an already-existing gateway; like restart, it is a lifecycle action on a resource that already exists.

Choose Fabric 84 when: an existing gateway needs to be shut down.
Choose this operation when: you need a new gateway to be created, not an existing one shut down.

### PowerBI 121 — Gateways_GetGateways

This sibling is the Power BI plane's equivalent listing operation, returning all gateways the caller has access to on the Power BI plane rather than the Fabric plane.

Choose PowerBI 121 when: you are working in the Power BI plane and need to list gateways available there.
Choose this operation when: you need to create a new gateway on the Fabric plane.

### PowerBI 122 — Gateways_GetGateway

This sibling is the Power BI plane's equivalent get-by-id operation, retrieving a single existing gateway's details on the Power BI plane.

Choose PowerBI 122 when: you are working in the Power BI plane and need details for one already-existing gateway by ID.
Choose this operation when: you need to create a new gateway on the Fabric plane, not retrieve one that already exists.
