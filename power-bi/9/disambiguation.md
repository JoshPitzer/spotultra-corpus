---
plane: PowerBI
spotultra_id: "9"
operation_id: Admin_GetCapacitiesAsAdmin
capability: capacities/capacities/list-as-admin
method: GET
path: /v1.0/myorg/admin/capacities
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 9 — Admin_GetCapacitiesAsAdmin

## Commonly confused with

### Fabric 1 — Capacities_ListCapacities

This operation lists capacities tenant-wide as a Fabric/Power BI administrator; Capacities_ListCapacities lists only the capacities the caller can access, either as administrator or as contributor.

Choose Fabric 1 when: you only need the capacities scoped to your own access, on the Fabric plane.
Choose this operation when: you're a Fabric administrator and need every capacity in the organization, including ones you don't personally administer or contribute to.

### Fabric 3 — Capacities_GetCapacity

This operation lists every capacity in the tenant as a Fabric/Power BI administrator; Capacities_GetCapacity retrieves a single capacity by ID, scoped to the caller's own administrator or contributor permissions on that capacity.

Choose Fabric 3 when: you already know one capacity's ID and only have — or only need — your own permissions on it.
Choose this operation when: you need the full tenant-wide capacity list as an administrator.

### PowerBI 75 — Capacities_GetCapacities

This operation lists this resource tenant-wide as a Fabric/Power BI administrator; Capacities_GetCapacities lists only the capacities the caller can access.

Choose PowerBI 75 when: you only need the capacities scoped to your own access, on the Power BI plane.
Choose this operation when: you're a Fabric administrator and need the full tenant-wide capacity inventory.
