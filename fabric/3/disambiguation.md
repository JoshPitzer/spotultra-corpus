---
plane: Fabric
spotultra_id: "3"
operation_id: Capacities_GetCapacity
capability: capacities/capacities/get
method: GET
path: /v1/capacities/{capacityId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 3 — Capacities_GetCapacity

## Commonly confused with

### Fabric 1 — Capacities_ListCapacities

This operation retrieves a single capacity by its ID; Capacities_ListCapacities lists all capacities the caller can access.

Choose Fabric 1 when: you don't yet know which capacity ID you need, or you want the full set of capacities available to you.
Choose this operation when: you already have a specific capacity ID and want just that capacity's details.

### PowerBI 9 — Admin_GetCapacitiesAsAdmin

This operation retrieves one capacity the caller has administrator or contributor permissions on; Admin_GetCapacitiesAsAdmin lists this resource tenant-wide, as a Fabric/Power BI administrator, not just the caller's own.

Choose PowerBI 9 when: you're a Fabric administrator and need the full tenant-wide capacity inventory rather than one capacity you personally have permissions on.
Choose this operation when: you want the details of one specific capacity you already have access to.

### PowerBI 75 — Capacities_GetCapacities

This operation retrieves a single capacity by ID; Capacities_GetCapacities lists all capacities the caller can access.

Choose PowerBI 75 when: you want the full list of capacities you can access, issued on the Power BI plane.
Choose this operation when: you already know the specific capacity ID and want just that one capacity's details.
