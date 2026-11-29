---
plane: PowerBI
spotultra_id: "75"
operation_id: Capacities_GetCapacities
capability: capacities/capacities/list
method: GET
path: /v1.0/myorg/capacities
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 75 — Capacities_GetCapacities

## Commonly confused with

### Fabric 1 — Capacities_ListCapacities

This operation is the Power BI plane call; Capacities_ListCapacities is the same semantic operation (list) issued on the Fabric plane instead (`api.fabric.microsoft.com`).

Choose Fabric 1 when: your integration is built against the Fabric REST API surface.
Choose this operation when: your integration is built against the Power BI REST API surface (`api.powerbi.com`).

### Fabric 3 — Capacities_GetCapacity

This operation lists all capacities the caller can access; Capacities_GetCapacity retrieves a single capacity by ID.

Choose Fabric 3 when: you already know a specific capacity's ID and want just that one capacity's details.
Choose this operation when: you want the full set of capacities available to you rather than one already-identified capacity.

### PowerBI 9 — Admin_GetCapacitiesAsAdmin

This operation lists only the capacities the caller can access; Admin_GetCapacitiesAsAdmin lists this resource tenant-wide as a Fabric/Power BI administrator, not just the caller's own.

Choose PowerBI 9 when: you're a Fabric administrator and need the full tenant-wide capacity inventory.
Choose this operation when: you only need the capacities scoped to your own access.
