---
plane: Fabric
spotultra_id: "1"
operation_id: Capacities_ListCapacities
capability: capacities/capacities/list
method: GET
path: /v1/capacities
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 1 — Capacities_ListCapacities

## Commonly confused with

### Fabric 3 — Capacities_GetCapacity

This operation lists all capacities the caller can access; Capacities_GetCapacity retrieves a single capacity by its ID.

Choose Fabric 3 when: you already know the specific capacity's ID and want that one capacity's details.
Choose this operation when: you want the full set of capacities available to you, not one already-identified capacity.

### PowerBI 9 — Admin_GetCapacitiesAsAdmin

This operation lists only the capacities the caller can access as administrator or contributor; Admin_GetCapacitiesAsAdmin lists every capacity in the tenant, tenant-wide, as a Fabric/Power BI administrator, regardless of the caller's own access to each one.

Choose PowerBI 9 when: you're a Fabric administrator and need the full tenant-wide capacity inventory, including capacities you don't personally administer or contribute to.
Choose this operation when: you only need the capacities scoped to your own access.

### PowerBI 75 — Capacities_GetCapacities

This operation is the same semantic listing issued on the Fabric plane (`api.fabric.microsoft.com`); Capacities_GetCapacities is the equivalent list call issued on the Power BI plane (`api.powerbi.com`) instead.

Choose PowerBI 75 when: your integration is built against the Power BI REST API surface (`api.powerbi.com`).
Choose this operation when: your integration is built against the Fabric REST API surface (`api.fabric.microsoft.com`).
