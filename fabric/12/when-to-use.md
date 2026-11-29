---
plane: Fabric
spotultra_id: "12"
operation_id: CapacitySettings_GetSparkSettings_(beta)
capability: capacities/spark-settings/get
method: GET
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 12 — CapacitySettings_GetSparkSettings_(beta)

## Use this when

- It needs to be confirmed whether workspace admins on a capacity are currently allowed to create their own custom Spark pools.
- Someone wants to check whether starter pools are enabled or disabled for the workspaces attached to a capacity.
- It needs to be verified whether job burst support is currently turned on for a capacity before troubleshooting slow Spark jobs.
- A capacity's current Spark configuration needs to be reviewed before deciding whether to change any of its settings.
- The existing Spark settings on a capacity need to be recorded as a baseline before making a change.
