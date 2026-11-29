---
plane: Fabric
spotultra_id: "12"
operation_id: CapacitySettings_GetSparkSettings_(beta)
capability: capacities/spark-settings/get
method: GET
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 12 — CapacitySettings_GetSparkSettings_(beta)

## Commonly confused with

### Fabric 13 — CapacitySettings_UpdateSparkSettings_(beta)

This id retrieves a single item by id (GET) and changes nothing; sibling 13 (update) changes the capacity's Spark settings by id (PATCH).

Choose Fabric 13 when: one or more of the capacity's Spark settings — workspace custom pools support, starter pool status, or job burst support — need to actually change.
Choose this operation when: the capacity's current Spark settings just need to be read, not changed.
