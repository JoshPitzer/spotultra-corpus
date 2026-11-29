---
plane: Fabric
spotultra_id: "3"
operation_id: Capacities_GetCapacity
capability: capacities/capacities/get
method: GET
path: /v1/capacities/{capacityId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 3 — Capacities_GetCapacity

## Use this when

- You already know a capacity's ID and want that capacity's current display name, SKU, region, and state.
- You need to confirm whether one specific capacity is Active before assigning a workspace to it.
- You want to refresh the details of a single capacity you've already identified, without re-listing every capacity you can access.
- You're validating a capacity ID that was entered or stored elsewhere and need to confirm it resolves to a real capacity you have permission on.
- You want to look up which SKU or region a particular capacity uses.
