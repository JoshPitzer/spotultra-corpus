---
plane: PowerBI
spotultra_id: "14"
operation_id: Admin_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 14 — Admin_GetRefreshablesForCapacity

## Use this when

- You're a Fabric administrator and need the refresh history for one specific capacity you already know the id of.
- You want to check refresh reliability for a single capacity without pulling every refreshable across the whole tenant.
- You're investigating a refresh problem reported against one capacity and need its dataset refresh statistics.
- You need administrator-level visibility into a capacity's refreshables even though you don't personally have standard access to it.
- You're building a per-capacity refresh health report and want to pull one capacity's refreshables at a time.
