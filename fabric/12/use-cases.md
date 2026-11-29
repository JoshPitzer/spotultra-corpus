---
plane: Fabric
spotultra_id: "12"
operation_id: CapacitySettings_GetSparkSettings_(beta)
capability: capacities/spark-settings/get
method: GET
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 12 — CapacitySettings_GetSparkSettings_(beta)

## 1. Investigating why workspace admins can't create custom pools

A workspace admin reports they can't create a custom Spark pool in their workspace. A capacity admin checks the capacity's Spark settings to see whether `workspaceCustomPoolsSupport` is disabled at the capacity level, which would explain the restriction.

## 2. Confirming job burst is on before a performance review

A team is troubleshooting a Spark job that seems capped below the capacity's maximum VCores. Checking the capacity's Spark settings shows whether `jobBurstSupport` is enabled, which determines whether a single job can use the full available VCore burst.

## 3. Recording current settings before a planned change

An admin is about to change several capacity-wide Spark toggles and wants a record of the current state first, in case the change needs to be reverted. Getting the capacity's Spark settings captures the existing `workspaceCustomPoolsSupport`, `workspaceStarterPoolStatus`, and `jobBurstSupport` values.
