---
plane: Fabric
spotultra_id: "13"
operation_id: CapacitySettings_UpdateSparkSettings_(beta)
capability: capacities/spark-settings/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 13 — CapacitySettings_UpdateSparkSettings_(beta)

## Commonly confused with

### Fabric 12 — CapacitySettings_GetSparkSettings_(beta)

This id updates an existing item's fields by id (PATCH); sibling 12 (get) only reads the capacity's current Spark settings (GET) without changing anything.

Choose Fabric 12 when: the capacity's current Spark settings just need to be checked, not changed.
Choose this operation when: one or more of the capacity's Spark settings — workspace custom pools support, starter pool status, or job burst support — need to actually change.
