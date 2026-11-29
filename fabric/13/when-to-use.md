---
plane: Fabric
spotultra_id: "13"
operation_id: CapacitySettings_UpdateSparkSettings_(beta)
capability: capacities/spark-settings/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 13 — CapacitySettings_UpdateSparkSettings_(beta)

## Use this when

- Workspace admins on a capacity need to be allowed, or blocked, from creating their own custom Spark pools.
- Starter pools need to be turned off, or back on, for the workspaces attached to a capacity.
- A single Spark job needs to be allowed to burst to the maximum available VCores, or that burst needs to be turned off.
- A capacity's Spark configuration needs to be brought in line with a new compute governance policy.
- Several capacity-wide Spark toggles need to be changed together in one update.
